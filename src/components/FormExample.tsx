import { type ExampleType, Example } from "./Example";
import { useState, useRef } from "react";
import { Table, type TableType } from "./Table";

interface InputField { 
    label: string; 
    value?: string; 
    valueNumber?: number; 
    selectValues?: { values: string[]; selected?: string}; 
    checkBoxvalues?: { values: string[]; selectedIndex?: string[]}; 
    placeholder?: string; 
}

export interface FormProps { 
    description?: string;
    inputsForms: InputField[]; 
    example?: (data: InputField[]) => ExampleType;
    table?: (data: InputField[]) => TableType
}

export function Form({ attr }: { attr: FormProps }) {
    const formRef = useRef<HTMLDivElement>(null);
    const [submittedData, setSubmittedData] = useState<InputField[]>(attr.inputsForms);
    const [showDialog, setShowDialog] = useState(false);
  
    const handleSubmit = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        if (!formRef.current) return;
    
        const form = new FormData();
    
        formRef.current.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select").forEach((element) => {
            if (!element.name) return;

            if (element instanceof HTMLInputElement && element.type === "checkbox") {
                if (element.checked) form.append(element.name, element.value);
            } else {
                form.set(element.name, element.value);
            }
        });
    
        const updatedData = attr.inputsForms.map((input, index) => {
            if (input.checkBoxvalues) {
                return {...input, checkBoxvalues: { values: input.checkBoxvalues.values, selectedIndex: form.getAll(input.label).map(String)}};
            }

            if (input.selectValues) {
                return {...input, selectValues: {...input.selectValues, selected: String(form.get(`form${index}`) ?? "")}};
            }

            if (input.valueNumber) {
                return {...input, valueNumber: Number(form.get(`form${index}`) ?? ""),};
            }

            return {...input, value: String(form.get(`form${index}`) ?? ""),};
        });
    
        setSubmittedData(updatedData);
        setShowDialog(false);
    };

    return (<>
        <div className={`bg-[#0008] w-screen h-screen fixed top-[0] left-[0] z-[999] ${showDialog ? 'grid' : 'hidden'}`}>
            <div ref={formRef} className="p-[10px] bg-[var(--full-color)] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65%] rounded-[10px] ">
                <div className="flex justify-between items-center h-[30px] mb-2">
                    <span>Modify</span>
                    <button type="button" onClick={() => setShowDialog(false)} className="bg-[var(--full-color-100)] px-3 py-[1px] rounded-[5px]">x</button>
                </div>
                <table className="w-full border-[1px] border-solid border-black table-fixed">
                    <tbody>
                        {attr.inputsForms.map((input, index) => (
                            <tr key={index} className="w-full border-[1px] border-solid border-black">
                                <td className="p-1 border-[1px] border-solid border-black">
                                    <label htmlFor={`form${index}`}>{input.label}: </label>
                                </td>
                                <td className="p-1 border-[1px] border-solid border-black">
                                    {input.value && <input type="text" id={`form${index}`} className="w-full p-1" 
                                           name={`form${index}`} 
                                           defaultValue={input.value} 
                                           placeholder={input.placeholder || ""}/>}
                                    {input.valueNumber && <input type="number" id={`form${index}`} className="w-full p-1" 
                                           name={`form${index}`} 
                                           defaultValue={input.valueNumber} 
                                           placeholder={input.placeholder || ""}/>}
                                    {input.selectValues && <select id={`form${index}`} name={`form${index}`} 
                                        defaultValue={input.selectValues.selected ?? ""} className="w-full p-1">
                                        {input.selectValues.values.map((value) => (
                                            <option key={value} value={value}>{value}</option>
                                        ))}
                                    </select>}
                                    {input.checkBoxvalues?.values?.map((value) => (
                                        <div key={value}>
                                            <input type="checkbox" id={value} name={input.label} value={value} 
                                                   defaultChecked={input.checkBoxvalues?.selectedIndex?.includes(value)}/>{" "}
                                            <label htmlFor={value}>{value}</label>
                                        </div>
                                    ))}
                                </td>
                            </tr>))}
                    </tbody>
                </table>
                <button type="button" onClick={handleSubmit} className="bg-[var(--full-color-300)] px-3 py-1 mt-3 rounded-[5px]">Click</button>
            </div>
        </div>

        <Example example={attr.example?.(submittedData) || {}} buttonFunction={() => setShowDialog(true)}/>

        {attr.table && <br/>}
        
        <Table table={attr.table?.(submittedData) || {}}/>
    </>);
}