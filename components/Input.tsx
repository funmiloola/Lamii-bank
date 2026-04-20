type InputProps =  React.InputHTMLAttributes<HTMLInputElement> &  {
    label?:string
}
export default function Input({label,...props}:InputProps) {
    return (
        <>
            <label className="flex justify-center items-start flex-col gap-2 text-[#6B7280] text-sm font-semibold">
            {label}
        <input {...props} className="w-full outline-none border border-[#E4E7EC] rounded-lg px-2 py-3 font-normal text-base"/> 
               
        </label>
        </>
    )
}