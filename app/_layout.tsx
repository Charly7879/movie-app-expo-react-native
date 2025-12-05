/**
 * RootLayout
 * Layout principal de la aplicación.
 */
import "./../global.css";

// Librería tansTack Query
import {
    QueryClient,
    QueryClientProvider
} from '@tanstack/react-query';
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Gestor de estados que se encarga de tareas asíncronas.
const queryClient = new QueryClient();

const RootLayout = () => {
    return (
        // Sin GestureHandlerRootView no funciona <FlatList /> del componente MovieCastContainer
        <GestureHandlerRootView>
            <QueryClientProvider client={queryClient}>
                <Stack screenOptions={{ headerShown: false }} />
            </QueryClientProvider>
        </GestureHandlerRootView>
    );
};
export default RootLayout;