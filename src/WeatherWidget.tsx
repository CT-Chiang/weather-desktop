import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Thermometer, CloudLightning, Snowflake, CloudFog } from 'lucide-react';

const DEFAULT_CITY = import.meta.env.VITE_DEFAULT_CITY || 'Taipei';

const WeatherWidget = () => {
  const [weather, setWeather] = useState({
    temp: '--',
    condition: '載入中...',
    icon: <Sun size={32} className="text-yellow-400" />,
    city: DEFAULT_CITY,
    lastUpdate: '--'
  });
  const [error, setError] = useState(null);

  // WMO Weather interpretation codes (WW)
  const getWeatherInfo = (code: number) => {
    if (code === 0) return { label: '晴朗', icon: <Sun size={32} style={{ color: '#fbbf24' }} /> };
    if ([1, 2, 3].includes(code)) return { label: '多雲', icon: <Cloud size={32} style={{ color: '#94a3b8' }} /> };
    if ([45, 48].includes(code)) return { label: '有霧', icon: <CloudFog size={32} style={{ color: '#94a3b8' }} /> };
    if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return { label: '下雨', icon: <CloudRain size={32} style={{ color: '#60a5fa' }} /> };
    if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: '下雪', icon: <Snowflake size={32} style={{ color: '#bae6fd' }} /> };
    if ([95, 96, 99].includes(code)) return { label: '雷雨', icon: <CloudLightning size={32} style={{ color: '#facc15' }} /> };
    return { label: '未知', icon: <Cloud size={32} style={{ color: '#94a3b8' }} /> };
  };

  const fetchWeather = async () => {
    try {
      // 1. 先透過 Geocoding API 將城市名稱轉為經緯度 (免 Key)
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${DEFAULT_CITY}&count=1&language=zh&format=json`
      );
      const geoData = await geoRes.json();
      
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('找不到該城市');
      }

      const { latitude, longitude, name } = geoData.results[0];

      // 2. 使用經緯度向 Open-Meteo 請求天氣 (免 Key)
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      
      if (!weatherRes.ok) {
        throw new Error('無法取得天氣資訊');
      }

      const weatherData = await weatherRes.json();
      const current = weatherData.current_weather;
      const { label, icon } = getWeatherInfo(current.weathercode);
      
      setWeather({
        temp: Math.round(current.temperature).toString(),
        condition: label,
        icon: icon,
        city: name,
        lastUpdate: new Date().toLocaleTimeString()
      });
      setError(null);
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.glassEffect}>
        <div style={styles.header}>
          <Thermometer size={16} />
          <span style={styles.city}>{weather.city}</span>
        </div>
        
        {error ? (
          <div style={styles.error}>{error}</div>
        ) : (
          <div style={styles.main}>
            {weather.icon}
            <div style={styles.tempGroup}>
              <span style={styles.temp}>{weather.temp}°</span>
              <span style={styles.condition}>{weather.condition}</span>
            </div>
          </div>
        )}

        <div style={styles.footer}>
          <span>最後更新: {weather.lastUpdate}</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '10px',
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    userSelect: 'none',
    WebkitAppRegion: 'drag' as any,
  },
  glassEffect: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    padding: '20px',
    width: '100%',
    color: 'white',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    opacity: 0.8,
    marginBottom: '15px',
  },
  main: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  tempGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  temp: {
    fontSize: '42px',
    fontWeight: '700',
    lineHeight: '1',
  },
  condition: {
    fontSize: '14px',
    marginTop: '4px',
    opacity: 0.9,
  },
  footer: {
    marginTop: '15px',
    fontSize: '10px',
    opacity: 0.5,
    textAlign: 'right',
  },
  city: {
    fontWeight: '500',
  },
  error: {
    fontSize: '14px',
    color: '#fca5a5',
    textAlign: 'center' as any,
    padding: '10px 0',
  }
};

export default WeatherWidget;
