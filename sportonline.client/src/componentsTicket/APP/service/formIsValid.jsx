/**
 * Checks if the form is valid and sets validation state accordingly.
 *
 * @param {Object} formRef - The reference to the form element.
 * @param {Function} setValidated - The state setter function for managing validation state.
 * @returns {boolean} - Returns true if the form is valid, false otherwise.
 */
export const formIsValid = (formRef, setValidated) => {
  const form = formRef.current;

  if (!form) {
    console.error("Form reference is not defined.");
    return false;
  }

  if (form.checkValidity() === false) {
    setValidated(true);
    return false;
  }

  return true;
};
