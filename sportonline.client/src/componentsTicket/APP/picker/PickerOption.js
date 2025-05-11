import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const PickerOption = ({ picker }) => {
  const data = useSelector((state) => state.pickerReducer);

  const getPickerOptions = () => {
    if (data.isSuccess) {
      var result = data.pickers?.[picker]?.map((option, index) => {
        return (
          <option key={index + 1} value={option.id}>
            {option.title || option.classServices}
          </option>
        );
      });
      if (result) {
        return [
          <option key={0} value={""}>
            {"انتخاب کنید"}
          </option>,
          ...result,
        ];
      }
    }
  };
  return getPickerOptions();
};
export default PickerOption;
