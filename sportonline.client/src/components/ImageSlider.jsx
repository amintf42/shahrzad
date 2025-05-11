import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Box, IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function ImageSlider() {
    const images = [
        '/images/water.jpg',
        '/images/slide1.png',
        '/images/complex.jpg',
    ];

    return (
        <Box
            sx={{
                marginTop: '50px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                maxWidth: '1200px',
                width: '100%',
                overflow: 'hidden',
                position: 'relative'
            }}
        >
            <Swiper
                modules={[Navigation, Autoplay]}
                navigation={{
                    prevEl: '.swiper-button-prev',
                    nextEl: '.swiper-button-next',
                }}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                style={{ width: '100%', height: '242px', position: 'relative' }}
            >
                {images.map((image, index) => (
                    <SwiperSlide key={index} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <img
                            draggable={false}
                            src={image}
                            alt={`Slide ${index + 1}`}
                            style={{
                                cursor: 'pointer',
                                transition: 'transform 0.5s ease-in-out',
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
                position: 'absolute',
                top: '50%',
                transform: 'translateY(-50%)',
            }}>
                <IconButton
                    className="swiper-button-prev"
                    sx={{
                        background: 'rgba(255, 255, 255, 0.8)',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.9)',
                        },
                        zIndex: 10
                    }}>
                    <ArrowBackIosNewIcon />
                </IconButton>
                <IconButton
                    className="swiper-button-next"
                    sx={{
                        background: 'rgba(255, 255, 255, 0.8)',
                        '&:hover': {
                            background: 'rgba(255, 255, 255, 0.9)',
                        },
                        zIndex: 10
                    }}>
                    <ArrowForwardIosIcon />
                </IconButton>
            </Box>
        </Box>
    );
}