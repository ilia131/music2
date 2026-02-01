export const metadata = {
    title: "Login | MySpotify",
  };


export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
     
       <section className="flex justify-center items-center">
           
          {children}
        
        </section>
        
    
    );
  }
  