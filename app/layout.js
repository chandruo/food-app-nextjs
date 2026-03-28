import { MainHeader } from '@/components/mainheader/MainHeader';
import HeaderBackground from "@/components/mainheader/HeaderBackground"
import './globals.css';

export const metadata = {
  title: 'NextLevel Food',
  description: 'Delicious meals, shared by a food-loving community.',
};

export default function RootLayout({params,  children  }) {
  return (
    <html lang="en">
      <body>
         <HeaderBackground></HeaderBackground>
        <MainHeader ></MainHeader>
        {children}
      </body>
    </html>
  );
}
