"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import { FaTimes } from "react-icons/fa";
import { Property } from "@/app/utils/type";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { cn } from "@/lib/utils";

const images = [
  "/assets/images/house-1.jpg",
  "/assets/images/house-2.jpg",
  "/assets/images/house-3.jpg",
  "/assets/images/house-4.jpg",
  "/assets/images/room-1.jpg",
  "/assets/images/room-2.jpg",
];

// Fixed the props destructuring
const ImageModal = ({
  isOpen,
  onClose,
  property,
  initialSlide = 0,
}: {
  isOpen: boolean;
  onClose: () => void;
  property: Property;
  initialSlide?: number;
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);
  const [currentSlide, setCurrentSlide] = useState(initialSlide);

  // Don't render the modal if it's not open
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0000004D] bg-opacity-75 p-4">
      <div className="relative bg-white rounded-[20px] lg:rounded-[25px] overflow-hidden max-w-[900px] w-full h-min">
        <button
          onClick={onClose}
          className="absolute top-1 right-1 lg:top-4 lg:right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
        >
          <FaTimes className="text-gray-700 text-xl" />
        </button>

        <div className="p-7 flex flex-col border border-gray-300 h-full">
          <div className="flex-1 rounded-lg">
            <Swiper
              spaceBetween={10}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[FreeMode, Thumbs]}
              className="aspect-[94/57] rounded-lg"
              onSlideChange={(data) => {
                setCurrentSlide(data.activeIndex);
              }}
              initialSlide={initialSlide}
            >
              {images.map((image, index) => (
                <SwiperSlide key={index}>
                  <Image
                    src={image}
                    alt={`Property Image ${index + 1}`}
                    className="w-full h-full object-cover rounded-lg"
                    width={800}
                    height={600}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="h-[80px] mb-3">
            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={5}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="h-[80px] mt-4 cursor-pointer m"
            >
              {images.map((image, index) => (
                <SwiperSlide key={index} className="h-80 aspect-[10/6]">
                  <Image
                    src={image}
                    alt={`Property Image ${index + 1}`}
                    className={cn(
                      "h-full aspect-[] object-cover rounded-lg border-3 border-transparent",
                      {
                        "border-primary-300": currentSlide === index,
                      }
                    )}
                    width={800}
                    height={600}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;