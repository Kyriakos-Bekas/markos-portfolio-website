"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { useSectionInView } from "~/src/lib/hooks";
import { useActiveSectionStore } from "~/src/lib/stores";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionStore();

  return (
    <section
      ref={ref}
      id='home'
      className='mb-28 max-w-200 text-center sm:mb-0 scroll-mt-400 sm:min-h-[45vh]'>
      <div className='flex items-center justify-center'>
        <div className='relative'>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "tween",
              duration: 0.2,
            }}>
            <Image
              src='https://images.unsplash.com/photo-1654110455429-cf322b40a906?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1160'
              alt='John portrait'
              width='192'
              height='192'
              quality='95'
              priority
              className='sm:size-40 size-24 rounded-full object-cover border-[0.35rem] sm:border-8 border-white shadow-xl'
            />
          </motion.div>
        </div>
      </div>

      <motion.h1
        className='mb-10 mt-4 sm:mt-8 px-4 text-2xl font-medium leading-normal! sm:text-4xl'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}>
        <span className='font-bold'>Hello, I'm John.</span> I'm a{" "}
        <span className='font-bold'>something</span> with{" "}
        <span className='font-bold'>8 years</span> of experience. I enjoy{" "}
        <span className='italic'>some things</span>. My focus is definitely{" "}
        <span className='underline'>a thing</span>.
      </motion.h1>

      <motion.div
        className='flex flex-col sm:flex-row items-center justify-center gap-2 px-4 text-lg font-medium'
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.1,
        }}>
        <Link
          href='#contact'
          className='group bg-gray-900 text-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:bg-gray-700 dark:focus:bg-gray-950 hover:bg-gray-700 dark:hover:bg-gray-950 active:bg-gray-700 dark:active:bg-gray-950 transition'
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}>
          Contact me here
        </Link>

        <a
          className='group bg-white px-7 py-3 flex items-center gap-2 rounded-full outline-none focus:bg-gray-100 dark:focus:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-900 active:bg-gray-100 dark:active:bg-gray-900 transition cursor-pointer borderBlack dark:bg-white/10'
          href='/CV.pdf'
          download>
          Download CV{" "}
          <HiDownload className='opacity-60 group-hover:translate-y-1 transition' />
        </a>

        <a
          className='bg-white p-4 text-gray-700 hover:text-gray-900 flex items-center gap-2 rounded-full focus:bg-gray-100 dark:focus:bg-white/10 hover:bg-gray-100 dark:hover:bg-white/10 active:bg-gray-100 dark:active:bg-white/10 transition cursor-pointer borderBlack dark:bg-white/10 dark:text-white/60'
          href='https://linkedin.com'
          target='_blank'>
          <BsLinkedin />
        </a>
      </motion.div>
    </section>
  );
}
