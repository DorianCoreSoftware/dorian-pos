export async function withPlacesTimeout<T>(request: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      request,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('Google Places no responde.')), 9000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
