'use client'

import { useState, useEffect } from 'react'

export default function CustomCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY })
        }

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('.hover-target')) {
                setIsHovering(true)
            }
        }

        const handleMouseOut = () => {
            setIsHovering(false)
        }

        window.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseover', handleMouseOver)
        document.addEventListener('mouseout', handleMouseOut)

        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseover', handleMouseOver)
            document.removeEventListener('mouseout', handleMouseOut)
        }
    }, [])

    return (
        <>
            <div 
                className={`custom-cursor ${isHovering ? 'hover' : ''}`} 
                style={{ 
                    left: `${position.x - 10}px`, 
                    top: `${position.y - 10}px` 
                }}
            />
            <div 
                className="custom-cursor-dot" 
                style={{ 
                    left: `${position.x - 3}px`, 
                    top: `${position.y - 3}px` 
                }}
            />
        </>
    )
}