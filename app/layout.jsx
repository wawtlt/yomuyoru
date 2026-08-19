export const metadata = {
  title: "よむよる — 物語を、聴く夜。",
  description: "気分に合わせて短編小説をつくり、声で楽しめる物語アプリ",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
