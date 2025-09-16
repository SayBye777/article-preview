import Image from "next/image"

export default function SocialLinks({isOpen}){
    if (!isOpen) return null

    return (
        <>
            {/* mobile version */}
            <div className="
                absolute inset-0
                flex items-center justify-between
                px-8 py-4
                bg-verygrayblue rounded-xl
                md:hidden
            ">
                <p className="text-gray-300 ">SHARE</p>
                <div className="flex gap-4">
                    <Image src="/icon-facebook.svg" width={20} height={20} alt="facebook"/>
                    <Image src="/icon-twitter.svg" width={20} height={20} alt="twitter"/>
                    <Image src="/icon-pinterest.svg" width={20} height={20} alt="pinterest"/>
                </div>
            </div>

            {/* desktop version */}
            <div className="
                hidden md:flex
                items-center gap-4
                bg-verygrayblue px-6 py-3 rounded-xl
                absolute right-0 bottom-[50px]
                shadow-lg
            ">
                <p className="text-gray-300">SHARE</p>
                <div className="flex gap-4">
                    <Image src="/icon-facebook.svg" width={20} height={20} alt="facebook"/>
                    <Image src="/icon-twitter.svg" width={20} height={20} alt="twitter"/>
                    <Image src="/icon-pinterest.svg" width={20} height={20} alt="pinterest"/>
                </div>
            </div>
        </>
    )
}
