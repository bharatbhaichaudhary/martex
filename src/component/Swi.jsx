import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Appbb() {
  return (
    <div >
         <Swiper
      modules={[Autoplay]}
      spaceBetween={30}
      slidesPerView={5}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false, 
      }}
      loop={true} 
    >
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>
      <SwiperSlide><img src="https://plus.unsplash.com/premium_photo-1756066699592-eb346b61309b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxfHx8ZW58MHx8fHx8" alt="" /></SwiperSlide>

    </Swiper>
    </div>
   
  );
}
