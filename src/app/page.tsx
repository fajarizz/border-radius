'use client'

import Image from "next/image";
import {useEffect, useState} from "react";

export default function Home() {
    const [value, setValue] = useState({
        topLeft: 0,
        topRight: 0,
        bottomLeft: 0,
        bottomRight: 0,
    })
    const [copied, setCopied] = useState(false)

    const handleChange = (value: number, key: string) => {
        setValue(prev => ({
            ...prev,
            [key]: value
        }))
    }

    const handleCopy = () => {
        const css = `
        border-top-left-radius: ${value.topLeft}px;
        border-top-right-radius: ${value.topRight}px;
        border-bottom-left-radius: ${value.bottomLeft}px;
        border-bottom-right-radius: ${value.bottomRight}px;
        `.trim()

        setCopied(true)

        navigator.clipboard.writeText(css)
    }

    useEffect(() => {
        setTimeout(() => {
            setCopied(false)
        }, 2000)
    }, [copied]);

    return (
        <div className="w-full h-[100vh] flex items-center justify-center">
            <div className="flex flex-col gap-5 items-stretch justify-center">
                <div className="flex flex-col gap-3 items-stretch justify-start bg-gray-400 p-5">
                    <p>border-top-left-radius: {value.topLeft}</p>
                    <p>border-top-right-radius: {value.topRight}</p>
                    <p>border-bottom-left-radius: {value.bottomLeft}</p>
                    <p>border-bottom-right-radius: {value.bottomRight}</p>
                    <button className={"bg-gray-300 text-gray-900"}
                            onClick={handleCopy}>{copied ? 'copied' : 'copy'}</button>
                </div>
                <div className="flex flex-row gap-5 items-stretch justify-center">
                    <div className="flex flex-col justify-between items-center">
                        <div className="bg-gray-500">
                            <input
                                type="number"
                                value={value.topLeft || ''}
                                onChange={(e) => handleChange(Number(e.target.value || '0'), 'topLeft')}
                                name="topLeft"
                            />
                        </div>
                        <div className="bg-gray-500">

                            <input type="number" value={value.bottomLeft || ''}
                                   onChange={(e) => handleChange(Number(e.target.value || '0'), 'bottomLeft')}
                                   name="bottomLeft"/>
                        </div>
                    </div>
                    <div className="w-[100px] h-[100px] bg-red-500 shrink-0" style={{
                        borderTopLeftRadius: value.topLeft,
                        borderTopRightRadius: value.topRight,
                        borderBottomLeftRadius: value.bottomLeft,
                        borderBottomRightRadius: value.bottomRight
                    }}></div>
                    <div className="flex flex-col justify-between items-center">
                        <div className="bg-gray-500">

                            <input type="number" value={value.topRight || ''}
                                   onChange={(e) => handleChange(Number(e.target.value || '0'), 'topRight')}
                                   name="topRight"/>
                        </div>
                        <div className="bg-gray-500">
                            <input type="number" value={value.bottomRight || ''}
                                   onChange={(e) => handleChange(Number(e.target.value || '0'), 'bottomRight')}
                                   name="bottomRight"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
