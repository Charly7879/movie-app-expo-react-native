/**
 * Formatter:
 * Clase helper para formatear datos
 */
export class Formatter {

    // Convierte un number a formato dinero
    public static currency(value: number): string {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(value);
    }
}