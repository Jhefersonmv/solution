import { Meta, StoryObj } from '@storybook/react';

const NewWarning = () => {
    return (
        <div className="warning-overlay">
            <div className="warning">
                {/* Icono de advertencia */}
                <div className="warning__icon-container">
                    <div className="warning__icon">
                        <span className="warning__icon-symbol">!</span>
                    </div>
                </div>

                {/* Botón de cierre */}
                <button className="warning__close-btn" aria-label="Close">
                    <span className="warning__close-icon">×</span>
                </button>

                {/* Contenido */}
                <div className="warning__content">
                    <h3 className="warning__title">Warning!</h3>
                    <div className="warning__message-container">
                        <p className="warning__message">
                            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, 
                            sed diam nonummy nibh euismod tincidunt ut laoreet dolore 
                            magna aliquam erat vo-
                        </p>
                    </div>
                    <button className="warning__confirm-btn">OKE</button>
                </div>
            </div>
        </div>
    );
};

// Configuración básica de Storybook
const meta = {
    component: NewWarning,
    title: 'Components/User/NewWarning',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        backgrounds: {
            default: 'light-gray',
            values: [{ name: 'light-gray', value: '#e8e8e8' }],
        },
    },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Historia por defecto
export const Default: Story = {};

// Variante Error 
export const ErrorVariant: Story = {
    render: () => (
        <div className="warning-overlay">
            <div className="warning warning--error">
                <div className="warning__icon-container">
                    <div className="warning__icon">
                        <span className="warning__icon-symbol">!</span>
                    </div>
                </div>
                <button className="warning__close-btn" aria-label="Close">
                    <span className="warning__close-icon">×</span>
                </button>
                <div className="warning__content">
                    <h3 className="warning__title">Error!</h3>
                    <div className="warning__message-container">
                        <p className="warning__message">
                            An error has occurred. Please try again.
                        </p>
                    </div>
                    <button className="warning__confirm-btn">CLOSE</button>
                </div>
            </div>
        </div>
    ),
};

// Variante Success
export const SuccessVariant: Story = {
    render: () => (
        <div className="warning-overlay">
            <div className="warning warning--success">
                <div className="warning__icon-container">
                    <div className="warning__icon">
                        <span className="warning__icon-symbol">✓</span>
                    </div>
                </div>
                <button className="warning__close-btn" aria-label="Close">
                    <span className="warning__close-icon">×</span>
                </button>
                <div className="warning__content">
                    <h3 className="warning__title">Success!</h3>
                    <div className="warning__message-container">
                        <p className="warning__message">
                            Operation completed successfully.
                        </p>
                    </div>
                    <button className="warning__confirm-btn">CONTINUE</button>
                </div>
            </div>
        </div>
    ),
};