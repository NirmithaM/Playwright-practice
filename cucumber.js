module.exports = {
    default: {
        requireModule: ['tsx/cjs'],
        
        require: [
            'support/custom-world.ts',
            'support/hooks.ts',
            'step-definitions/heroku/*.steps.ts',
            'step-definitions/saucedemo/*.steps.ts'
        ],


        format: ['progress'],
        publishQuiet: true,
        parallel: 1
    }
};