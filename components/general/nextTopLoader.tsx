import NextTopLoader from "nextjs-toploader";

export default function TopLoader() {
  return (
    <NextTopLoader
      color="var(--color-accent)"
      height={3}
      crawl
      crawlSpeed={200}
      initialPosition={0.1}
      speed={300}
      easing="ease"
      showSpinner={false}
      shadow="0 0 10px var(--color-accent), 0 0 5px var(--color-accent)"
      zIndex={1600}
    />
  );
}