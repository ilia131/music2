import { createSlice } from '@reduxjs/toolkit';
import type  {PayloadAction} from '@reduxjs/toolkit'
interface AuthState {
	isAuthenticated: boolean;
	isLoading: boolean;
}

interface AuthState {
	isAuthenticated: boolean;
	accessToken: string | null;
	initialLoadFinished: boolean;
}

const initialState: AuthState = {
	isAuthenticated: false,
	accessToken: null,
	initialLoadFinished: false,
	isLoading:false,
};

const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		setAuth: (state, action: PayloadAction<string | undefined>) => {
			state.isAuthenticated = true;
			state.accessToken = action.payload ?? localStorage.getItem('access');
		},
		logout: (state) => {
			state.isAuthenticated = false;
			state.accessToken = null;
			localStorage.removeItem('access');
			localStorage.removeItem('refresh');
		},
		finishInitialLoad: (state) => {
			state.initialLoadFinished = true;
		},
	},
});

export const { setAuth, logout, finishInitialLoad } = authSlice.actions;
export default authSlice.reducer;
