// Config inicial da ferramenta 
module.exports = function (ArgGrunt) {

    ArgGrunt.initConfig({

        pkg: ArgGrunt.file.readJSON('package.json'), // atributo de configuração.
        less: {
            development: { // Nome de configuração (O Grunt ñ sabe o que é esse ambiente de desenvolvimento)
                files: {
                    'ambDesenv/styles/main.css': 'src/styles/main.less'
                }
            },
            production: { // Nome de configuração (O Grunt ñ sabe o que é esse ambiente de produção)
                options: {
                    compress: true,
                },
                files: {
                    'ambProd/styles/main.css': 'src/styles/main.less'
                }
            }
        },
        watch: { // Quando o .less e o .html mudarem, execute essas tarefas
            less: {
                files: ['src/styles/*.less'],
                tasks: ['less:development', 'less:production']
            },
            html: {
                files: ['index.html'],
                tasks: ['replace:ambDesenv']
            }
        },
        replace: { //Configuração do plugin de 'substituição' no diretório de desenvolvimento
            ambDesenv: { // Aqui é configurado o nome da configuração-alvo
                options: {
                    prefix: '@@',
                    patterns: [ // É um vetor que vai conter a palavra que o plugin fará a substituição no .html, e vai buscar através dos '@@'
                        {
                            match: 'enderecoCSS', // str que estará com os @@, para o plugin achar e efetuar a substituição
                            replacement: './styles/main.css'
                        },
                        {
                            match: 'enderecoJS',
                            replacement: '../sort.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true, // flatten = achatar
                        src: ['index.html'],
                        dest: 'ambDesenv/'
                    }
                ]
            },
            ambProd: { // Aqui é configurado o nome da configuração-alvo
                options: {
                    prefix: '@@',
                    patterns: [ // É um vetor que vai conter a palavra que o plugin fará a substituição no .html, e vai buscar através dos '@@'
                        {
                            match: 'enderecoCSS', // str que estará com os @@, para o plugin achar e efetuar a substituição
                            replacement: './styles/main.css'
                        },
                        {
                            match: 'enderecoJS',
                            replacement: './script/sortMin.js'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true, // flatten = achatar
                        src: ['tempProd/index.html'],
                        dest: 'ambProd/'
                    }
                ]
            }
        },
        htmlmin: { //Configuração do plugin 'grunt-contrib-htmlmin'
            ambProd: { //Target name é colocado de acordo com meu critério de nome
                options: {
                    removeComments: true, //Vai remover comentários no .html
                    collapseWhitespace: true
                },
                files: {
                    'tempProd/index.html': 'index.html'
                }
            }
        },
        clean: ['tempProd'], // Vetor com a pasta-temporária que eu quero deletar

        uglify: {
            target: {
                files: {
                    'ambProd/script/sortMin.js': 'sort.js'
                }
            }
        }
    })

    ArgGrunt.loadNpmTasks('grunt-contrib-less')
    ArgGrunt.loadNpmTasks('grunt-contrib-watch')
    ArgGrunt.loadNpmTasks('grunt-replace') //Plugin para substituir arquivo
    ArgGrunt.loadNpmTasks('grunt-contrib-htmlmin') //Plugin para minificar o código HTML
    ArgGrunt.loadNpmTasks('grunt-contrib-uglify') // Plugin: minificar o JS
    ArgGrunt.loadNpmTasks('grunt-contrib-clean') // Plugin para apagar uma pasta temporária

    // vetor de todas as funções que serão executadas nessa tarefa. 
    ArgGrunt.registerTask('default', ['watch'])
    ArgGrunt.registerTask('subst', ['htmlmin:ambProd', 'uglify', 'replace:ambProd', 'clean']) // Tarefa (subst), que o HTML irá minificado para a pasta temporária. 
    ArgGrunt.registerTask('injetCssHTML', []) // Irá fazer a injeção do .css e do .js
    ArgGrunt.registerTask('substJS', ['replace:ambDesenv']) 
    ArgGrunt.registerTask('delTemp', []) //Task que deleta a pasta temporária que havia sido criada
}