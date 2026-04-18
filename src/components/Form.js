import React from 'react';
import { useForm } from 'react-hook-form';
import List from './List';
import { default as api } from '../store/apiSlice';
import { supabase } from "../supabaseClient"; // ✅ FIXED PATH

export default function Form() {

    const { register, handleSubmit, resetField, setValue, watch } = useForm({
        defaultValues: { type: "Investment" }
    });

    const [addTransaction] = api.useAddTransactionMutation();

    const getCategory = async (text) => {
        const res = await fetch("http://localhost:5000/ai/category", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
        });

        return await res.json();
    };

    const onSubmit = async (data) => {

        // 🔥 GET USER FROM SUPABASE
        const user = (await supabase.auth.getUser()).data.user;

        await addTransaction({
            ...data,
            userId: user.id   // ✅ IMPORTANT
        }).unwrap();

        resetField('name');
        resetField('amount');
    };

    return (
        <div className="form max-w-sm mx-auto w-96 bg-white shadow-lg rounded-xl p-6">

            <h1 className='font-bold pb-6 text-2xl text-center text-gray-700'>
                Add Transaction
            </h1>

            <form id='form' onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-5">

                    {/* NAME */}
                    <input
                        type="text"
                        {...register('name')}
                        placeholder='e.g. Swiggy, Salary, Uber'
                        className='w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400'

                        onBlur={async (e) => {
                            const text = e.target.value;
                            if (!text) return;

                            const category = await getCategory(text);

                            setValue("type", category.type);
                            setValue("category", category.category);
                        }}
                    />

                    {/* TYPE */}
                    <select
                        {...register('type')}
                        value={watch("type")}
                        className='w-full px-4 py-2 border rounded-lg bg-gray-50'
                    >
                        <option value="Investment">Investment</option>
                        <option value="Expense">Expense</option>
                        <option value="Savings">Savings</option>
                    </select>

                    {/* AMOUNT */}
                    <input
                        type="number"
                        {...register('amount')}
                        placeholder='Amount (₹)'
                        className='w-full px-4 py-2 border rounded-lg'
                    />

                    {/* HIDDEN CATEGORY */}
                    <input type="hidden" {...register("category")} />

                    {/* BUTTON */}
                    <button className='w-full py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600'>
                        Add Transaction
                    </button>

                </div>
            </form>

            <div className="mt-6">
                <List />
            </div>
        </div>
    );
}