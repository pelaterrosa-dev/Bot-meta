import typescript from 'rollup-plugin-typescript2'

export default {
input: 'src/app.ts',

output: {
    file: 'dist/app.js',
    format: 'es',
    sourcemap: false
},

plugins: [
    typescript({
        tsconfig: './tsconfig.json',
        include: ['*.ts', '**/*.ts'],
        clean: true,
        check: true,
        tsconfigOverride: {
            compilerOptions: {
                declaration: false,
                declarationMap: false,
                module: 'ESNext',
                target: 'ES2022'
            }
        }
    })
],

onwarn(warning, warn) {
    if (warning.code === 'UNRESOLVED_IMPORT') return
    warn(warning)
}

}