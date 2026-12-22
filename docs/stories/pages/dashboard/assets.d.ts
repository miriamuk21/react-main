// Lets TypeScript accept image imports, which Vite turns into URLs.
declare module "*.jpg" {
  const src: string;
  export default src;
}
