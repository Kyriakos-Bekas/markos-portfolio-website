import { FaPaperPlane } from "react-icons/fa";
import { useFormStatus } from "react-dom";

export default function SubmitBtn() {
  const { pending } = useFormStatus();

  return (
    <button
      type='submit'
      className='group flex items-center justify-center sm:m-0 ml-auto gap-2 h-12 w-32 bg-gray-900 text-white rounded-full outline-none transition-all focus:bg-gray-700 hover:bg-gray-700 dark:focus:bg-gray-950 dark:hover:bg-gray-950 dark:bg-gray-800 dark:bg-opacity-10 disabled:scale-100 disabled:bg-opacity-65 cursor-pointer disabled:cursor-not-allowed'
      disabled={pending}>
      {pending ? (
        <div className='h-5 w-5 animate-spin rounded-full border-b-2 border-white'></div>
      ) : (
        <>
          Submit{" "}
          <FaPaperPlane className='text-xs opacity-70 transition-all group-hover:translate-x-1 group-hover:-translate-y-1' />{" "}
        </>
      )}
    </button>
  );
}
