import Header from "@/components/common/header/Header";
import "./globals.css";
import Sidebar from "@/components/common/sidebar/Sidebar";
import Player from "@/components/player/Player";
import Footer from "@/components/common/footer/Footer";
import RightBar from "@/components/common/rightbar/RightBar";
import Provider from '@/redux/provider';
import Setup from "@/components/utils/Setup";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa">
      <body className="flex flex-col h-screen  ">  
        <Provider >
            <Setup />
      
            <main className="w-screen max-h-full overflow-y-auto ">
              {children}
            </main>
        </Provider>
      </body>
    </html>
  );
}
