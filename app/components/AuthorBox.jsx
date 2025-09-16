"use client"
import Image from "next/image"
import SocialLinks from "./SocialLinks"
import { useState } from "react"

export default function AuthorBox(){
    const [open, setOpen] = useState(false)
    return (
        <div className="relative flex justify-between items-center">
            <div className="flex gap-4 items-center">
                <Image
                    src="/avatar-michelle.jpg"
                    width={35}
                    height={35}
                    alt="avatar"
                    className="rounded-full"
                /> 
                <div className="flex flex-col">
                    <h2 className="font-bold">Michelle Appleton</h2>
                    <time>28 Jun 2020</time>
                </div>
            </div>
            <div 
                onClick={() => setOpen(!open)}
                className="w-[30px] h-[30px] hover:bg-grayblue bg-lightgrayblue cursor-pointer rounded-full flex items-center justify-center relative z-20"
            >
                <Image
                    src="/icon-share.svg"
                    width={15}
                    height={15}
                    alt="share"
                />
            </div>
            
            <SocialLinks isOpen={open} />
        </div>
    )
}