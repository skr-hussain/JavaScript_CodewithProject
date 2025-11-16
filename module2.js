//import {modulefun, modvar}from './module.js'

var {modulefun} = require('./module1.js')
modulefun()
// Error 'ERR_INVALID_MODULE_SPECIFIER' b/c it run on commonjs
