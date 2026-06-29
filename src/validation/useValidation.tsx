import { useContext } from "react";
import ValidationContext, {
  type ValidationContextType,
} from "./ValidationContext";

export default function useValidation() {
  const validation = useContext<ValidationContextType>(ValidationContext);
  return validation;
}
