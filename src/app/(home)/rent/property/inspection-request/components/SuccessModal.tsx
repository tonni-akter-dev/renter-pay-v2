import React, { useState, useEffect, useRef } from 'react'
import tik from '../../../../../../../public/assets/icons/tik.png';
import Image from 'next/image';
import Confetti from 'react-confetti';

const SuccessModal = ({ closeModal }: { closeModal: () => void }) => {
    const [showConfetti, setShowConfetti] = useState(true);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Function to update dimensions
        const updateDimensions = () => {
            if (modalRef.current) {
                const rect = modalRef.current.getBoundingClientRect();
                setDimensions({
                    width: rect.width,
                    height: rect.height
                });
            }
        };

        // Initial update after a short delay to ensure modal is rendered
        const timer = setTimeout(() => {
            updateDimensions();
        }, 100);

        // Update on window resize
        window.addEventListener('resize', updateDimensions);

        // Stop confetti after 4 seconds
        const confettiTimer = setTimeout(() => {
            setShowConfetti(false);
        }, 4000);

        return () => {
            window.removeEventListener('resize', updateDimensions);
            clearTimeout(timer);
            clearTimeout(confettiTimer);
        };
    }, []);

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
            onClick={closeModal}
        >
            <div
                ref={modalRef}
                className="relative bg-white rounded-lg p-4 md:p-6 w-full max-w-md mx-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Confetti container */}
                <div className="absolute inset-0 overflow-hidden rounded-lg">
                    {showConfetti && dimensions.width > 0 && (
                        <Confetti
                            width={dimensions.width}
                            height={dimensions.height}
                            recycle={false}
                            numberOfPieces={200}
                            gravity={0.1}
                            initialVelocityY={-15}
                            initialVelocityX={-5}
                            colors={['#FFD700', '#FFA500', '#FF8C00', '#FFB347', '#FFCC00', '#FFD700']}
                            confettiSource={{
                                x: 0,
                                y: 0,
                                w: dimensions.width,
                                h: 0
                            }}
                            drawShape={(ctx) => {
                                // Draw larger, more prominent confetti pieces
                                ctx.beginPath();
                                
                                // Randomly choose between rectangle, circle, and star
                                const shapeType = Math.floor(Math.random() * 3);
                                const size = Math.random() * 8 + 6; // Larger size: 6-14px
                                
                                if (shapeType === 0) {
                                    // Rectangle
                                    ctx.rect(-size/2, -size/2, size, size * 0.6);
                                } else if (shapeType === 1) {
                                    // Circle
                                    ctx.arc(0, 0, size/2, 0, Math.PI * 2);
                                } else {
                                    // Star
                                    const spikes = 5;
                                    const outerRadius = size/2;
                                    const innerRadius = size/4;
                                    
                                    for (let i = 0; i < spikes * 2; i++) {
                                        const radius = i % 2 === 0 ? outerRadius : innerRadius;
                                        const angle = (i * Math.PI) / spikes - Math.PI / 2;
                                        const x = Math.cos(angle) * radius;
                                        const y = Math.sin(angle) * radius;
                                        
                                        if (i === 0) {
                                            ctx.moveTo(x, y);
                                        } else {
                                            ctx.lineTo(x, y);
                                        }
                                    }
                                }
                                
                                ctx.closePath();
                                ctx.fill();
                            }}
                            tweenDuration={3000}
                        />
                    )}
                </div>
                
                {/* Modal content */}
                <div className="relative z-10">
                    <div className="absolute right-4 top-4">
                        <button
                            onClick={closeModal}
                            className="text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className='flex flex-col items-center justify-center text-center pt-4'>
                        <div className="relative mb-5">
                            <div className="absolute inset-0 bg-primary-500 rounded-full opacity-20 blur-xl scale-150"></div>
                            <Image className="relative z-10" src={tik} alt="Success" width={80} height={80} />
                        </div>
                        <h2 className="text-h4 font-semibold text-primary-500 !leading-[110%] text-center mb-3">Your inspection request has been submitted!</h2>
                        <p className="text-neutral-300 mb-10 font-medium text-sm md:text-base">
                            Our agent will contact you within 24 hours to confirm your appointment.
                        </p>
                    </div>
                    <div className="flex gap-5 items-center justify-center">
                        <button
                            onClick={closeModal}
                            className="border border-primary-500 rounded-md text-primary-500 py-2 px-4 hover:bg-primary-500 hover:text-white font-medium transition-all"
                        >
                            Back to Property
                        </button>
                        <button
                            className="bg_gradient login_btn text-primary-50 text-base font-medium rounded-md transition-colors duration-200 border border-primary-500 hover:bg-white hover:text-primary-500 py-2 px-4"
                        >
                            Browse More Properties
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SuccessModal;