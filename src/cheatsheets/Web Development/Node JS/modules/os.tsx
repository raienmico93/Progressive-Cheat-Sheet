import { type Components } from "../../../../components/Documentation"

export const NJSOs: Components[] = [
    {
        title: 'What is the OS Module?',
        definition: [
            `The os module is a built-in Node.js module that provides information about the operating system, hardware, and system resources. `,
            `It is useful for monitoring system performance and creating OS-aware applications.`
        ]
    }, {
        title: 'Importing the os Module',
        definition: 'The os module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {codeExample: {code: `const os = require('os');`}}
    }, {
        title: 'OS Methods',
        lists: [
            {
                title: 'os.platform()',
                definition: 'Returns the operating system platform like win32, linux, or darwin.',
                example: {
                    codeExample: {code: `console.log(os.platform());`},
                    outputExample: {outputCode: `win32`},
                    explanation: 'Allows you to execute specific logic tailored to the user\'s operating system (e.g., configuring file path conventions).'
                }
            }, {
                title: 'os.type()',
                definition: `Returns the operating system name (e.g., 'Linux', 'Darwin', 'Windows_NT').`,
                example: {
                    codeExample: {code: `console.log(os.type());`},
                    outputExample: {outputCode: `Windows_NT`},
                    explanation: 'Differentiates between OS families, providing slightly more generic OS information than the os.platform() method.'
                }
            }, {
                title: 'os.release()',
                definition: 'Returns the operating system release version.',
                example: {
                    codeExample: {code: `console.log(os.release());`},
                    outputExample: {outputCode: `10.0.19043`},
                    explanation: 'Returns the specific kernel version string (e.g., \'10.0.19044\' for Windows 10).'
                }
            }, {
                title: 'os.cpus()',
                definition: 'Returns an array of objects containing detailed information about each CPU/core on your machine (model, speed, and times).',
                example: {
                    codeExample: {code: `console.log(os.cpus());`},
                    outputExample: {outputCode: `[
  {
    model: 'Intel(R) Core(TM) i7-7500U CPU @ 2.70GHz',
    speed: 2904,
    times: {
      user: 3336531,
      nice: 0,
      sys: 2446109,
      idle: 7713734,
      irq: 253250
    }
  },
  {
    model: 'Intel(R) Core(TM) i7-7500U CPU @ 2.70GHz',
    speed: 2904,
    times: { user: 3825265, nice: 0, sys: 1051171, idle: 8619671, irq: 31187 }
  },
  {
    model: 'Intel(R) Core(TM) i7-7500U CPU @ 2.70GHz',
    speed: 2904,
    times: { user: 3327953, nice: 0, sys: 2415265, idle: 7752890, irq: 49546 }
  },
  {
    model: 'Intel(R) Core(TM) i7-7500U CPU @ 2.70GHz',
    speed: 2904,
    times: { user: 3933875, nice: 0, sys: 1091328, idle: 8470906, irq: 25437 }
  }
]`},
                    explanation: 'Useful for determining how many processing threads you have available so you can utilize Node.js\'s Cluster module or Worker Threads for parallel processing.'
                }
            }, {
                title: 'os.arch()',
                definition: 'Returns the CPU architecture for which the Node.js binary was compiled.',
                example: {
                    codeExample: {code: `console.log(os.arch());`},
                    outputExample: {outputCode: `x64`},
                    explanation: 'Helpful for dynamically serving appropriate architecture-specific binaries or ensuring compatibility before downloading dependencies.'
                }
            }, {
                title: 'os.totalmem()',
                definition: 'Returns the total amount of system memory in bytes.',
                example: {
                    codeExample: {code: `const totalGB = os.totalmem() / 1024 / 1024 / 1024;
console.log(\`$\{totalGB.toFixed(2)\} GB\`);`},
                    outputExample: {outputCode: `15.91 GB`},
                    explanation: 'Returns the physical RAM capacity installed on the host machine.'
                }
            }, {
                title: 'os.freemem()',
                definition: 'Returns the amount of free system memory in bytes.',
                example: {
                    codeExample: {code: `const freeGB = os.freemem() / 1024 / 1024 / 1024;
console.log(\`$\{freeGB.toFixed(2)\} GB\`);`},
                    outputExample: {outputCode: `8.04 GB`},
                    explanation: ': Converts the raw byte integer into gigabytes to check available RAM.'
                }
            }, {
                title: 'os.uptime()',
                definition: 'Returns the system uptime in seconds (how long the computer has been running since the last reboot).',
                example: {
                    codeExample: {code: `console.log(\`Uptime: $\{os.uptime() / 3600\} hours\`);`},
                    outputExample: {outputCode: `Uptime: 9.509375 hours`},
                    explanation: 'Divides the seconds by 3600 to present the uptime in hours, which is great for server monitoring scripts.'
                }
            }, {
                title: 'os.userInfo()',
                definition: 'Returns information about the currently effective user.',
                example: {
                    codeExample: {code: `console.log(os.userInfo());`},
                    outputExample: {outputCode: `[Object: null prototype] {
  uid: -1,
  gid: -1,
  username: 'user',
  homedir: 'C:\\\\Users\\\\user',
  shell: null
}`},
                    explanation: 'Returns an object containing the username, uid, gid, shell path, and homedir.'
                }
            }, {
                title: 'os.networkInterfaces()',
                definition: 'Returns an object containing network interfaces that have been assigned a network address.',
                example: {
                    codeExample: {code: `console.log(os.networkInterfaces());`},
                    explanation: `Gives you access to low-level network addresses (like your machine's local IP address), which is useful for setting up localized server listeners.`
                }
            }, {
                title: 'os.homedir()',
                definition: 'Returns the string path of the current user\'s home directory.',
                example: {
                    codeExample: {code: `console.log(os.homedir());`},
                    outputExample: {outputCode: `C:\\Users\\user`},
                    explanation: 'Helps locate configuration files or save user-specific data dynamically regardless of the active working environment.'
                }
            },  {
                title: 'os.tmpdir()',
                definition: 'Returns the operating system\'s default directory for temporary files.',
                example: {
                    codeExample: {code: `console.log(os.tmpdir());`},
                    outputExample: {outputCode: `C:\\Users\\user\\AppData\\Local\\Temp`},
                    explanation: 'Useful for creating scratch files during application runtime without hardcoding paths.'
                }
            }, {
                title: 'os.endianness()',
                definition: 'Returns CPU byte order.',
                example: {
                    codeExample: {code: `console.log(os.endianness());`},
                    outputExample: {outputCode: `LE`},
                    explanation: 'Usually returns LE (Little Endian).'
                }
            }, {
                title: 'os.constants.signals',
                definition: 'Provides operating system-specific constants. ',
                example: {
                    codeExample: {code: `console.log(os.constants.signals);`},
                    outputExample: {outputCode: `[Object: null prototype] {
  SIGHUP: 1,
  SIGINT: 2,
  SIGQUIT: 3,
  SIGILL: 4,
  SIGABRT: 22,
  SIGFPE: 8,
  SIGKILL: 9,
  SIGSEGV: 11,
  SIGTERM: 15,
  SIGBREAK: 21,
  SIGWINCH: 28
}`},
                    explanation: 'Useful for system-level programming.'
                }
            }, 
        ]
    }
]