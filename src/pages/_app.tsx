import "@/styles/globals.css";
import Layout from "@/components/Layout";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps: { nav, ...pageProps} }: AppProps) {
  return <Layout nav={nav}><Component {...pageProps} /></Layout>;
}
