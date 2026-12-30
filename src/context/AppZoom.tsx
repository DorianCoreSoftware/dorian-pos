import React, {createContext, forwardRef, useContext, useState} from 'react';
import {
  StyleSheet, Text as NativeText, TextInput as NativeInput,
  type TextProps, type TextInputProps, type TextStyle,
} from 'react-native';

export const zoomLevels = [0.9, 1, 1.15, 1.3, 1.45, 1.6];
const key = 'dorian:app:zoom';
const Zoom = createContext({scale: 1, setScale: (_next: number) => {}});
export const useAppZoom = () => useContext(Zoom);

function readScale() {
  try {
    const storage = globalThis.localStorage;
    const value = Number(storage?.getItem(key) ?? storage?.getItem('dorian:kitchen:zoom'));
    return zoomLevels.includes(value) ? value : 1;
  } catch {
    return 1;
  }
}

export function AppZoomProvider({children}: React.PropsWithChildren) {
  const [scale, update] = useState(readScale);
  const value = React.useMemo(() => ({
    scale,
    setScale(next: number) {
      if (!zoomLevels.includes(next)) return;
      update(next);
      try {
        globalThis.localStorage?.setItem(key, String(next));
      } catch {
        console.warn('El tamaño de texto solo se conservará durante esta sesión.');
      }
    },
  }), [scale]);
  return <Zoom.Provider value={value}>{children}</Zoom.Provider>;
}

// Keep native accessibility scaling. Nested labels without an explicit size
// inherit their parent's scaled typography instead of applying the factor twice.
const InsideText = createContext(false);
function useScaledStyle(style: TextProps['style'], input = false) {
  const {scale} = useAppZoom();
  const nested = useContext(InsideText);
  if (scale === 1) return style;
  const base = StyleSheet.flatten(style) ?? {};
  const extra: TextStyle = {};
  if (base.fontSize != null || !nested) extra.fontSize = Math.round((base.fontSize ?? 14) * scale);
  if (base.lineHeight != null) extra.lineHeight = Math.round(base.lineHeight * scale);
  if (input && typeof base.height === 'number' && scale > 1) {
    extra.height = base.height + Math.ceil((base.fontSize ?? 14) * (scale - 1));
  }
  return [style, extra];
}

export type Text = NativeText;
export const Text = forwardRef<NativeText, TextProps>((props, ref) => {
  const style = useScaledStyle(props.style);
  return (
    <InsideText.Provider value={true}>
      <NativeText {...props} ref={ref} style={style} />
    </InsideText.Provider>
  );
});

export type TextInput = NativeInput;
export const TextInput = forwardRef<NativeInput, TextInputProps>((props, ref) => (
  <NativeInput {...props} ref={ref} style={useScaledStyle(props.style, true)} />
));
