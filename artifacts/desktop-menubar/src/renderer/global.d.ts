export {};

declare global {
  interface Window {
    agencyDesktop: {
      openExternal: (url: string) => Promise<void>;
      copyText: (value: string) => void;
    };
  }
}
