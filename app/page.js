import Image from "next/image";
import ContentBox from "./components/ContentBox";

export default function Home() {
  return (
    <div className="font-manrope text-[13px] min-h-screen flex justify-center items-center bg-lightgrayblue">      
      
      <main className="w-full max-w-[800px] p-4 lg:p-0">
        <section className="flex flex-col lg:flex-row rounded-xl overflow-hidden bg-white h-full">          
          {/* mobile version */}
          <div className="relative w-full h-[200px] lg:hidden">
            <Image
              src="/drawers.jpg"
              alt="drawer"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* desktop version */}
          <div className="hidden lg:block w-full">
            <Image 
              src="/drawers.jpg" 
              width={300} 
              height={150} 
              alt="drawer" 
            />
          </div>
          
          <ContentBox/>

        </section>
      </main>
    </div>
  );
}
