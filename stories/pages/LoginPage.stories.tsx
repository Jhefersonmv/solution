import { Meta, StoryObj } from '@storybook/react';
import { Formik } from 'formik';
import { BrowserRouter } from 'react-router-dom';
import TextInput from '~/modules/user/shared/components/form/TextInput';
import SubmitButton from '~/modules/user/shared/components/form/SubmitButton';

const LoginPage = () => {
    return (
        <div className="o-grid">
            <div className="o-grid__inner">
                {/* Columna del formulario */}
                <div className="o-grid__span o-grid__span--24 o-grid__span-md--12 login-form-container">
                    <div className="login-form-wrapper">
                        {/* Header */}
                        <div className="login-header">
                            <h1 className="login-title">
                                Log in or register to access your online account
                            </h1>
                            <p className="login-subtitle">
                                Send us securely your medical questions.
                            </p>
                            <p className="login-description">
                                Login if you already have an account with us or proceed to register if this is the first time you request our services.
                            </p>
                        </div>

                        {/* Formulario */}
                        <div className="login-form">
                            {/* Campo Email */}
                            <div className="h-margin-bottom-15">
                                <TextInput
                                    label="E-mail address"
                                    name="email"
                                    type="email"
                                    placeholder="someuser@test.com"
                                />
                            </div>

                            {/* Campo Password */}
                            <div className="h-margin-bottom-20">
                                <TextInput
                                    label="Password"
                                    name="password"
                                    type="password"
                                    link={{
                                        label: 'Forgot your password?',
                                        to: '/forgot-password',
                                    }}
                                />
                            </div>

                            {/* Botón de Login */}
                            <div className="h-margin-bottom-30">
                                <SubmitButton label="LOG IN" />
                            </div>

                            {/* Registro */}
                            <div className="login-register">
                                <p className="login-register__text">
                                    Don&apos;t have an account?
                                </p>
                                <div className="login-register__link-wrapper">
                                    <span className="login-register__icon">›</span>
                                    <span className="login-register__link">
                                        CREATE YOUR ACCOUNT
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Columna de la imagen */}
                <div className="o-grid__span o-grid__span--24 o-grid__span-md--12 login-image-container">
                    <img 
                        src="/assets/login-image.jpg" 
                        alt="Couple cooking together" 
                        className="login-image"
                    />
                </div>
            </div>
        </div>
    );
};

// Componente envuelto con Router para todas las historias
const LoginPageWithRouter = ({ initialValues, initialErrors, initialTouched }: any) => {
    return (
        <BrowserRouter>
            <Formik
                initialValues={initialValues}
                initialErrors={initialErrors}
                initialTouched={initialTouched}
                validate={(values) => {
                    const errors: any = {};
                    
                    if (!values.email) {
                        errors.email = 'Please enter your email.';
                    }
                    
                    if (!values.password) {
                        errors.password = 'Please enter your password.';
                    }
                    
                    return errors;
                }}
                onSubmit={(values) => {
                    console.log('Login submitted:', values);
                    alert('Login successful!');
                }}
            >
                <LoginPage />
            </Formik>
        </BrowserRouter>
    );
};

const meta = {
    component: LoginPage,
    title: 'Pages/LoginPage',
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
    },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// Historia por defecto
export const Default: Story = {
    render: () => (
        <LoginPageWithRouter 
            initialValues={{ email: '', password: '' }}
            initialErrors={{}}
            initialTouched={{}}
        />
    ),
};

// Historia con errores de validación
export const WithValidationErrors: Story = {
    render: () => (
        <LoginPageWithRouter 
            initialValues={{ email: '', password: '' }}
            initialErrors={{ 
                email: 'Please enter your email.',
                password: 'Please enter your password.'
            }}
            initialTouched={{ 
                email: true, 
                password: true 
            }}
        />
    ),
};

// Historia para vista Mobile
export const Mobile: Story = {
    render: () => (
        <LoginPageWithRouter 
            initialValues={{ email: '', password: '' }}
            initialErrors={{}}
            initialTouched={{}}
        />
    ),
    parameters: {
        viewport: {
            defaultViewport: 'mobile1',
        },
    },
};

// Historia para vista Tablet
export const Tablet: Story = {
    render: () => (
        <LoginPageWithRouter 
            initialValues={{ email: '', password: '' }}
            initialErrors={{}}
            initialTouched={{}}
        />
    ),
    parameters: {
        viewport: {
            defaultViewport: 'tablet',
        },
    },
};