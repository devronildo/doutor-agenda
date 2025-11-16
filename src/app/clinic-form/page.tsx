import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import z from "zod";
import ClinicForm from "./components/form";

const clinicFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Nome é obrigatório" })

});
 
const ClinicFormPage = () => {
    
      
    return (
    <Dialog open={true}>
      <form>
        
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Adicionar clínica</DialogTitle>
            <DialogDescription>
              Adicione uma clínica para continuar.
            </DialogDescription>
          </DialogHeader>
           <ClinicForm />
         
        </DialogContent>
      </form>
    </Dialog>
    );
}
 
export default ClinicFormPage;