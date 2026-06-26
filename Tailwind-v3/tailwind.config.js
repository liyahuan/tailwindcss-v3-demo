/** @type {import('tailwindcss').Config} */
module.exports =  {
    // corePlugins: {
    //     preflight: false,
    // },
    content: [
        './src/html/*.html'
    ],
    theme: {
        colors: {
            error: '#FF0000',
            blue: '#005BBF',
            white: '#ffffff'
        },
        extend: {
        // ...
        },
    },
    plugins: [],
}