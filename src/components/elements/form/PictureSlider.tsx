'use client';

import { Splide, SplideSlide } from '@splidejs/react-splide';
import { Splide as SplideType } from '@splidejs/splide';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import '@splidejs/splide/css';

type PictureSliderProps = {
    name: string;
    pictures: string[];
    isThumbs?: boolean;
};

type SplideInstance = {
    sync: (splide: SplideType) => void;
    splide?: SplideType;
};

const Slides = ({ pictures, name, isThumbs }: PictureSliderProps) => (
    <>
        {pictures.map(
            (picture, index) =>
                picture && (
                    <SplideSlide
                        key={`${picture}-${index}`}
                        className={`rounded flex items-center overflow-hidden hover:opacity-60 ease-out duration-300 ${isThumbs ? 'h-[120px]' : ''}`}
                    >
                        <div className={`relative w-full ${isThumbs ? 'h-full' : 'aspect-video'}`}>
                            <Image
                                src={picture}
                                alt={name}
                                fill
                                style={{ objectFit: 'contain' }}
                                sizes={isThumbs ? '120px' : '640px'}
                            />
                        </div>
                    </SplideSlide>
                )
        )}
    </>
);

export const PictureSlider = ({
    name,
    pictures,
}: PictureSliderProps) => {
    const mainRef = useRef<SplideInstance | null>(null);
    const thumbsRef = useRef<SplideInstance | null>(null);
    const mainOptions = {
        type: 'loop',
        arrows: pictures.filter(picture => picture !== undefined).length > 1,
    };
    const thumbsOptions = {
        type: 'slide',
        rewind: true,
        gap: '0.5rem',
        perPage: 4,
        pagination: false,
        cover: true,
        isNavigation: true,
        arrows: false,
    };
    useEffect(() => {
        if (mainRef.current && thumbsRef.current && thumbsRef.current.splide) {
            mainRef.current.sync(thumbsRef.current.splide);
        }
    }, []);

    return (
        <div className="relative">
            <Splide options={mainOptions} ref={mainRef}>
                <Slides pictures={pictures} name={name} />
            </Splide>
            <Splide
                options={thumbsOptions}
                ref={thumbsRef}
                className="mt-2 hidden lg:block"
            >
                <Slides pictures={pictures} name={name} isThumbs />
            </Splide>
        </div>
    );
};
