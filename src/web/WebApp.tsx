import {WebMotion} from './components/WebSkeleton';
import { SupportNotice, WebErrorBoundary } from '../components/SupportNotice';
import React, {
  useEffect,
  useState,
} from 'react';

import {
  StatusBar, Pressable, Text,
  View,
} from 'react-native';

import styles from './WebApp.styles';
import { useBusiness } from '../context/BusinessContext';
import WebMenuScreen from './screens/web-menu-screen/WebMenuScreen';
import WebAccountScreen from './screens/web-account-screen/WebAccountScreen';
import WebLoyaltyScreen from './screens/web-loyalty-screen/WebLoyaltyScreen';
import WebEventsScreen from './screens/web-events-screen/WebEventsScreen';
import WebEventQuoteScreen from './screens/web-event-quote-screen/WebEventQuoteScreen';
import WebCookieNotice from './components/web-cookie-notice/WebCookieNotice';
import DorianWebChat from './components/dorian-web-chat/DorianWebChat';
import { trackWebVisit } from '../services/webAnalyticsService';

type WebRoute =
  | 'menu'
  | 'loyalty'
  | 'events'
  | 'eventQuote'
  | 'account';

function getCurrentRoute():
  WebRoute {
  if (
    typeof window ===
    'undefined'
  ) {
    return 'menu';
  }

  if (
    window.location.pathname.startsWith(
      '/recompensas',
    )
  ) {
    return 'loyalty';
  }

  if (
    window.location.pathname.startsWith(
      '/eventos/cotizacion/',
    )
  ) {
    return 'eventQuote';
  }

  if (
    window.location.pathname ===
    '/eventos' ||
    window.location.pathname.startsWith(
      '/eventos/',
    )
  ) {
    return 'events';
  }

  if (
    window.location.pathname ===
    '/cuenta' ||
    window.location.pathname.startsWith(
      '/cuenta/',
    )
  ) {
    return 'account';
  }

  return 'menu';
}

function getEventQuoteToken(): string {
  if (typeof window === 'undefined') {
    return '';
  }

  const prefix = '/eventos/cotizacion/';
  const path = window.location.pathname;
  if (!path.startsWith(prefix)) {
    return '';
  }

  return decodeURIComponent(path.slice(prefix.length).split('/')[0] ?? '');
}

export default function WebApp() {
  const {
    theme, error: settingsError, refreshBusiness,
  } = useBusiness();
  const [offline, setOffline] = useState(() => typeof navigator !== 'undefined' && navigator.onLine === false);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);
  const [
    route,
    setRoute,
  ] =
    useState<WebRoute>(
      getCurrentRoute(),
    );

  useEffect(
    () => {
      void trackWebVisit();
    },
    [],
  );

  useEffect(
    () => {
      if (
        typeof window ===
        'undefined'
      ) {
        return;
      }

      const handlePopState =
        () => {
          setRoute(
            getCurrentRoute(),
          );
        };

      window.addEventListener(
        'popstate',
        handlePopState,
      );

      return () => {
        window.removeEventListener(
          'popstate',
          handlePopState,
        );
      };
    },
    [],
  );

  const goToRewards =
    (): void => {
      if (
        typeof window !==
        'undefined'
      ) {
        window.history.pushState(
          {},
          '',
          '/recompensas',
        );
      }

      setRoute(
        'loyalty',
      );
    };


  const goToEvents =
    (): void => {
      if (
        typeof window !==
        'undefined'
      ) {
        window.history.pushState(
          {},
          '',
          '/eventos',
        );
      }

      setRoute(
        'events',
      );
    };


  const goToAccount =
    (): void => {
      if (
        typeof window !==
        'undefined'
      ) {
        window.history.pushState(
          {},
          '',
          '/cuenta',
        );
      }

      setRoute(
        'account',
      );
    };

  const goToMenu =
    (): void => {
      if (
        typeof window !==
        'undefined'
      ) {
        window.history.pushState(
          {},
          '',
          '/',
        );
      }

      setRoute(
        'menu',
      );
    };

  return (
    <View
      style={[
        styles.safeArea,
        {
          backgroundColor:
            theme.background,
        },
      ]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor={
          theme.background
        }
      />

      {(offline || settingsError) && (
        <View style={{ backgroundColor: theme.surface, padding: 10, alignItems: 'center' }}>
          <Text accessibilityRole="alert" style={{color: theme.text}}>
            {offline ? 'Sin conexión. Revisa tu red antes de confirmar.' : 'No se pudieron cargar los datos del negocio.'}
          </Text>
          {settingsError && !offline && <Pressable onPress={() => void refreshBusiness()}>
            <Text style={{color: theme.primary, padding: 10}}>Reintentar</Text>
          </Pressable>}
          <View style={{width: '100%', maxWidth: 460}}><SupportNotice topic="el acceso a la web" /></View>
        </View>
      )}
      <WebMotion />
      <WebErrorBoundary key={route}>
      <div className="dc-web dc-enter" style={{display:'flex',flexDirection:'column',flex:1,minHeight:0}}>
      <View
        style={[
          styles.container,
          {
            backgroundColor:
              theme.background,
          },
        ]}
      >
        {
          route ===
            'eventQuote'
            ? (
              <WebEventQuoteScreen
                token={getEventQuoteToken()}
                onBack={goToMenu}
              />
            )
            : route ===
              'loyalty'
            ? (
              <WebLoyaltyScreen
                onBack={
                  goToMenu
                }
                onAccountPress={
                  goToAccount
                }
              />
            )
            : route ===
              'events'
              ? (
                <WebEventsScreen
                  onBack={
                    goToMenu
                  }
                />
              )
            : route ===
              'account'
              ? (
                <WebAccountScreen
                  onBack={
                    goToMenu
                  }
                  onRewardsPress={
                    goToRewards
                  }
                />
              )
              : (
                <WebMenuScreen
                  onRewardsPress={
                    goToRewards
                  }
                  onAccountPress={
                    goToAccount
                  }
                  onEventsPress={
                    goToEvents
                  }
                />
              )
        }
      </View>

      </div>
      </WebErrorBoundary>
      <WebErrorBoundary><DorianWebChat /></WebErrorBoundary>

      <WebCookieNotice />
    </View>
  );
}