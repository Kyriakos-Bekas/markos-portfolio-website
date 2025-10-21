import Link from "next/link";

export default function Footer() {
  return (
    <footer className='mb-10 px-4 text-center text-gray-500'>
      <small className='block text-xs'>
        &copy; 2030 John Doe. All rights reserved.
      </small>
      <div className='my-2 h-px w-60 bg-gray-200 dark:bg-gray-800 mx-auto'></div>
      <p className='text-xs'>
        Website created by{" "}
        <Link
          href='https://www.linkedin.com/in/kyriakos-bekas/'
          target='_blank'
          className='underline text-slate-700 dark:text-slate-300'>
          Kyriakos Bekas
        </Link>
      </p>
    </footer>
  );
}
