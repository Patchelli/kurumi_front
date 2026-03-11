import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import React from 'react';

export interface IFooterAction {
   id: string;
   icon: React.ReactNode;
   action: () => void;
   placeholder: string;
   style: number;
}

interface FooterActionMobileState {
   options: IFooterAction[];
}

const initialState: FooterActionMobileState = {
   options: [],
};

const footerActionMobileSlice = createSlice({
   name: 'footerActionMobile',
   initialState,
   reducers: {
      addOption: (state, action: PayloadAction<IFooterAction>) => {
         if (!state.options.some(opt => opt.id === action.payload.id)) {
            state.options.push(action.payload);
         }
      },
      removeOption: (state, action: PayloadAction<string>) => {
         state.options = state.options.filter(opt => opt.id !== action.payload);
      },
      clearOptions: (state) => {
         state.options = [];
      },
   },
});

export const { addOption, removeOption, clearOptions } = footerActionMobileSlice.actions;

export default footerActionMobileSlice.reducer;
