import React, { useCallback, useId } from "react";
import { TDropDownProps } from "./dropDown.types";
import Table from "@src/components/table/table";
import { FaChevronDown } from "react-icons/fa";
import { MdEdit } from "react-icons/md";

const DropDown: React.FC<TDropDownProps> = ({ item, onToggle, onEdit }) => {
   const contentId = useId();
   const headerId = useId();

   const handleToggle = useCallback(() => {
      onToggle(item.id);
   }, [item.id, onToggle]);

   const handleEditClick = useCallback(() => {
      onEdit(item.step);
   }, [item.step, onEdit]);

   return (
      <div className="w-full bg-[#E9E9E9] rounded overflow-hidden shadow-md">
         {/* Header */}
         <button
            type="button"
            id={headerId}
            className="flex items-center justify-between w-full h-[3.5rem] px-4 py-4 cursor-pointer hover:bg-neutral-200 transition-colors text-left"
            onClick={handleToggle}
            aria-expanded={item.isOpen}
            aria-controls={contentId}
         >
            <h3 className="text-base font-medium text-primary-700 flex-1 text-[1rem]">
               {item.title}
            </h3>

            {/* Edit Button */}
            {item.step && (
               <button
                  onClick={(e) => {
                     e.stopPropagation();
                     handleEditClick();
                  }}
                  className="p-1 mr-2 text-gray-600 hover:text-primary-700 transition-colors"
                  aria-label={`Editar ${item.title}`}
               >
                  <MdEdit className="w-4 h-4" />
               </button>
            )}

            {/* Chevron */}
            <FaChevronDown
               className={`w-4 h-4 text-gray-600 transition-transform duration-200 ${
                  item.isOpen ? "rotate-180" : ""
               }`}
               aria-hidden="true"
            />
         </button>

         {/* Content */}
         <div
            id={contentId}
            role="region"
            aria-labelledby={headerId}
            hidden={!item.isOpen}
            className="bg-white p-2"
         >
            {item.isOpen && (
               <div className=" ">
                  {item.isLoading ? (
                     <div className="flex justify-center items-center py-8">
                        <span className="text-gray-600">Carregando...</span>
                     </div>
                  ) : item.isEmpty || !item.data || item.data.length === 0 ? (
                     <div className="flex justify-center items-center py-8">
                        <span className="text-gray-600">
                           Nenhum item encontrado
                        </span>
                     </div>
                  ) : (
                     <Table
                        data={item.data}
                        columns={item.columns || []}
                        isLoading={item.isLoading}
                        caption={`Conteúdo de ${item.title}`}
                     />
                  )}
               </div>
            )}
         </div>
      </div>
   );
};

export default React.memo(DropDown);
