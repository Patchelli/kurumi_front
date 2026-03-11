import { TbAlertCircle } from "react-icons/tb";

export const SystemText = ({ text }: { text: string[] }) => {
   return (
      <div className="bg-[#CCE0FF] border border-[#CCE0FF] rounded p-3 flex items-start gap-2">
         <div className="text-sm flex items-center gap-2">
            <TbAlertCircle className="text-[#0C66E4] w-5 h-5" />
            <div className="text-[#0C66E4] text-sm leading-relaxed">
               {text.map((item, index) => (
                  <p key={index}>{item}</p>
               ))}
            </div>
         </div>
      </div>
   );
};
