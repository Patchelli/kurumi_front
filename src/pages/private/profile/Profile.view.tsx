import React from "react";
import { useProfileController } from "./Profile.controller";
import Container from "@src/components/container/container";
import Header from "@src/components/header/header";
import Content from "@src/components/content/content";
import Button from "@src/components/button/button";
import { Input } from "@src/components/input";
import Modal from "@src/components/modals/modalDefault";
import { Check, Eye, EyeClosed, Icon, X } from "lucide-react";

export const ProfileView = ({
   handleGoHome,
   setModalOpen,
   modalOpen,
   control,
   errors,
   password,
   handleSubmit,
   passwordVisible,
   setPasswordVisible,
   setConfirmPasswordVisible,
   confirmPasswordVisible,
   rules,
   handleValidateAndConfirmChangePassword,
   validationForm,
}: ReturnType<typeof useProfileController>) => {
   return (
      <Container>
         <Header title="Perfil" pageRoad={["Inicial", "Perfil"]} />
         <Content>
            <div className="flex flex-col gap-3">
               <div className="flex flex-col gap-2 py-2">
                  <p className="font-bold text-xl text-primary-700">
                     Aqui voce pode gerenciar suas informações e alterar sua
                     senha.
                  </p>
               </div>
               <div className="border-t border-neutral-300" />
               <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="col-span-5 justify-end">
                     <Input
                        label="Nova senha"
                        name="newPassword"
                        type={passwordVisible ? "text" : "password"}
                        iconRightSecondary={
                           <button
                              type="button"
                              onClick={() =>
                                 setPasswordVisible((prev) => !prev)
                              }
                           >
                              {passwordVisible ? <EyeClosed /> : <Eye />}
                           </button>
                        }
                        placeholder="Digite a nova senha"
                        control={control}
                        errors={errors}
                     />
                     <ul className="flex flex-col gap-1 text-sm mt-3">
                        {rules.map((rule, idx) => {
                           const isValid = rule.test(password || "");
                           return (
                              <li key={idx} className="flex items-center gap-2">
                                 <span
                                    className={`font-bold ${isValid ? "text-green-600" : "text-red-600"}`}
                                 >
                                    {isValid ? <Check /> : <X />}
                                 </span>
                                 <span>{rule.label}</span>
                              </li>
                           );
                        })}
                     </ul>
                  </div>
                  <div className="col-span-5 justify-end">
                     <Input
                        label="Confirme a nova senha"
                        name="confirmPassword"
                        type={confirmPasswordVisible ? "text" : "password"}
                        iconRightSecondary={
                           <button
                              type="button"
                              onClick={() =>
                                 setConfirmPasswordVisible((prev) => !prev)
                              }
                           >
                              {confirmPasswordVisible ? <EyeClosed /> : <Eye />}
                           </button>
                        }
                        placeholder="Digite a nova senha"
                        control={control}
                        errors={errors}
                     />
                  </div>
               </div>
            </div>
            <div className="pt-4 mt-4 border-t border-neutral-300 flex">
               <Button
                  onClick={handleValidateAndConfirmChangePassword}
                  style="primary-outline"
                  description="Alterar senha"
                  disabled={!validationForm()}
               />
            </div>
            <Modal
               isOpen={modalOpen}
               onClose={() => setModalOpen(false)}
               title="Atenção!"
               description="Tem certeza que deseja alterar a senha? A senha atual será perdida. Deseja continuar?"
               buttons={[
                  {
                     description: "Cancelar",
                     onClick: () => setModalOpen(false),
                     style: "primary-outline",
                  },
                  {
                     description: "Confirmar",
                     onClick: () => handleSubmit(),
                     style: "primary",
                  },
               ]}
            />
         </Content>
      </Container>
   );
};
