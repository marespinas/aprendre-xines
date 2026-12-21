/* Contenido de la app. Edita aquí y sube el cambio a GitHub.
   Los APUNTES se escriben en markdown, en la carpeta Markdown/ (un .md por subunidad).
   Aquí solo se enlazan: notes:'markdown/Inicial_I/archivo.md'
   Criterio: dialogs = frases completas · words = palabras sueltas (sin repetir entre capítulos) */
const W=(h,p,c)=>({h,p,c});
const DL=(t,l)=>({t,l});

window.HANYU_DATA = {blocks:[{name:'Inicial I', units:[

 {name:'Introducción', nop:true, notes:'markdown/Inicial_I/0_introduccion.md', words:[]},

 /* ───────── 1. PRESENTARSE ───────── */
 {name:'Presentarse', notes:'markdown/Inicial_I/1_presentarse.md',
  dialogs:[
   DL('Saludos',[['A','你好！','Nǐ hǎo!','¡Hola!'],['B','你好！你好吗？','Nǐ hǎo! Nǐ hǎo ma?','¡Hola! ¿Cómo estás?'],['A','我很好，谢谢。','Wǒ hěn hǎo, xièxie.','Estoy muy bien, gracias.'],['B','再见！','Zàijiàn!','¡Adiós!'],['A','再见！','Zàijiàn!','¡Adiós!']]),
   DL('Con el profesor',[['A','老师，早上好！','Lǎoshī, zǎoshang hǎo!','Profesor, ¡buenos días!'],['B','早上好！你叫什么名字？','Zǎoshang hǎo! Nǐ jiào shénme míngzi?','¡Buenos días! ¿Cómo te llamas?'],['A','我叫王小明。','Wǒ jiào Wáng Xiǎomíng.','Me llamo Wang Xiaoming.'],['B','很高兴认识你。','Hěn gāoxìng rènshi nǐ.','Encantado de conocerte.'],['A','谢谢，老师。再见！','Xièxie, lǎoshī. Zàijiàn!','Gracias, profesor. ¡Adiós!']]),
   DL('Conocerse',[['A','你好，你姓什么？','Nǐ hǎo, nǐ xìng shénme?','Hola, ¿cuál es tu apellido?'],['B','我姓王，我叫小明。','Wǒ xìng Wáng, wǒ jiào Xiǎomíng.','Me apellido Wang, me llamo Xiaoming.'],['A','我很高兴认识你。','Wǒ hěn gāoxìng rènshi nǐ.','Encantado de conocerte.'],['B','认识你我也很高兴。','Rènshi nǐ wǒ yě hěn gāoxìng.','Yo también estoy encantado.']]),
   DL('Trato formal',[['A','您好！您贵姓？','Nín hǎo! Nín guì xìng?','Buenos días. ¿Cuál es su apellido? (formal)'],['B','您好！我姓王。','Nín hǎo! Wǒ xìng Wáng.','Hola. Me apellido Wang.'],['A','我姓李。很高兴认识您。','Wǒ xìng Lǐ. Hěn gāoxìng rènshi nín.','Yo me apellido Li. Encantado de conocerle.'],['B','认识您我也很高兴。','Rènshi nín wǒ yě hěn gāoxìng.','Yo también estoy encantado.']]),
   DL('Una disculpa',[['A','对不起！','Duìbuqǐ!','¡Lo siento!'],['B','没关系。','Méi guānxi.','No pasa nada.'],['A','谢谢！','Xièxie!','¡Gracias!'],['B','不客气。','Bú kèqi.','De nada.']]),
   DL('Buenas noches',[['A','老师，晚安！','Lǎoshī, wǎn’ān!','Profesor, ¡buenas noches!'],['B','晚安！再见！','Wǎn’ān! Zàijiàn!','¡Buenas noches! ¡Adiós!']])],
  words:[
   /* Pronombres */
   W('我','wǒ','Yo'),W('你','nǐ','Tú'),
   W('他','tā','Él'),W('她','tā','Ella'),
   W('它','tā','Ello (cosa o animal)'),W('您','nín','Usted'),
   W('们','men','Sufijo de plural'), W('请','qǐng','Por favor'),
   
   /* Cortesía */
   W('很','hěn','Puente ante adjetivo (no significa «muy»)'),W('好','hǎo','Bueno / bien'),
   W('谢谢','xièxie','Gracias'),W('不客气','bú kèqi','De nada'),
   W('对不起','duìbuqǐ','Lo siento'),W('没关系','méi guānxi','No pasa nada'),  
   W('你好','nǐ hǎo','Hola'),W('再见','zàijiàn','Adiós'),
   W('早上','zǎoshang','Mañana (por la mañana)'),W('晚安','wǎn’ān','Buenas noches'),

   /* Presentaciones */
   W('叫','jiào','Llamarse'),W('什么','shénme','¿Qué?'),
   W('名字','míngzi','Nombre'),W('姓','xìng','Apellido / apellidarse'),
   W('老师','lǎoshī','Profesor/a'),W('学生','xuésheng','Estudiante'),
   W('同学','tóngxué','Compañero/a de clase'),W('朋友','péngyou','Amigo/a'),
   W('认识','rènshi','Conocer'),W('高兴','gāoxìng','Contento/a')]},

 /* ───────── 2. GRAMÁTICA ───────── */
 {name:'Gramática básica', notes:'markdown/Inicial_I/2_gramatica.md',
  dialogs:[
   DL('¿Quién es?',[['A','他是谁？','Tā shì shéi?','¿Quién es él?'],['B','他是老师。','Tā shì lǎoshī.','Es profesor.'],['A','她是谁？','Tā shì shéi?','¿Quién es ella?'],['B','她是学生。','Tā shì xuésheng.','Es estudiante.'],['A','她是中国人吗？','Tā shì Zhōngguó rén ma?','¿Es china?'],['B','她不是中国人。','Tā bú shì Zhōngguó rén.','No es china.']]),
   DL('¿Y tú?',[['A','你好吗？','Nǐ hǎo ma?','¿Cómo estás?'],['B','我很好，你呢？','Wǒ hěn hǎo, nǐ ne?','Estoy muy bien, ¿y tú?'],['A','我也很好。','Wǒ yě hěn hǎo.','Yo también estoy bien.'],['B','你是学生吗？','Nǐ shì xuésheng ma?','¿Eres estudiante?'],['A','我不是学生，我是老师。','Wǒ bú shì xuésheng, wǒ shì lǎoshī.','No soy estudiante, soy profesor.']]),
   DL('También / tampoco',[['A','我是学生，你呢？','Wǒ shì xuésheng, nǐ ne?','Soy estudiante, ¿y tú?'],['B','我也是学生。','Wǒ yě shì xuésheng.','Yo también soy estudiante.'],['A','他是老师吗？','Tā shì lǎoshī ma?','¿Él es profesor?'],['B','他不是老师。','Tā bú shì lǎoshī.','No es profesor.'],['A','我也不是老师。','Wǒ yě bú shì lǎoshī.','Yo tampoco soy profesor.']]),
   DL('Todos y ninguno',[['A','你们都是学生吗？','Nǐmen dōu shì xuésheng ma?','¿Sois todos estudiantes?'],['B','我们不都是学生，他是老师。','Wǒmen bù dōu shì xuésheng, tā shì lǎoshī.','No todos somos estudiantes, él es profesor.'],['A','你们都是中国人吗？','Nǐmen dōu shì Zhōngguó rén ma?','¿Sois todos chinos?'],['B','我们都不是中国人，我们是西班牙人。','Wǒmen dōu bú shì Zhōngguó rén, wǒmen shì Xībānyá rén.','Ninguno es chino, somos españoles.']]),
   DL('Contar con 个 y 口',[['A','你们几个人？','Nǐmen jǐ gè rén?','¿Cuántos sois?'],['B','我们五个人。','Wǒmen wǔ gè rén.','Somos cinco.'],['A','你家有几口人？','Nǐ jiā yǒu jǐ kǒu rén?','¿Cuántas personas hay en tu familia?'],['B','我家有四口人：爸爸、妈妈、哥哥和我。','Wǒ jiā yǒu sì kǒu rén: bàba, māma, gēge hé wǒ.','Somos cuatro: papá, mamá, mi hermano mayor y yo.']])],
  words:[
   W('是','shì','Ser'),W('不','bù','No'),
   W('有','yǒu','Tener / haber'),W('没有','méiyǒu','No tener / no haber'),
   W('也','yě','También / tampoco'), W('都','dōu','Todos / todo'),  
   W('谁','shéi','¿Quién?'), W('哪','nǎ','¿Cuál? / ¿Qué?'), 
   W('几','jǐ','¿Cuántos? (hasta ~10)'),  W('的','de','Partícula de posesión'),W('和','hé','Y (une sustantivos)'),
   W('这','zhè','Esto / este'),W('那','nà','Aquello / aquel'),
   W('口','kǒu','Clasificador de miembros de la familia'),W('个','gè','Clasificador general'),
  W('吗','ma','Partícula interrogativa (sí/no)'),W('呢','ne','¿Y tú? / ¿y…?')]},

 /* ───────── 3. NÚMEROS ───────── */
 {name:'Números', notes:'markdown/Inicial_I/3_numeros.md',
  dialogs:[
   DL('Número de teléfono',[['A','你的电话号码是多少？','Nǐ de diànhuà hàomǎ shì duōshao?','¿Cuál es tu número de teléfono?'],['B','我的电话是幺三八，幺幺幺幺。','Wǒ de diànhuà shì yāo sān bā, yāo yāo yāo yāo.','Mi teléfono es 138-1111.'],['A','谢谢！','Xièxie!','¡Gracias!'],['B','不客气。','Bú kèqi.','De nada.']]),
   DL('Número de habitación',[['A','你的房间是多少？','Nǐ de fángjiān shì duōshao?','¿Cuál es tu habitación?'],['B','我的房间是幺零幺。','Wǒ de fángjiān shì yāo líng yāo.','Mi habitación es la 101.']]),
   DL('Contar personas',[['A','你们是两个人吗？','Nǐmen shì liǎng gè rén ma?','¿Sois dos personas?'],['B','是，我们是两个人。','Shì, wǒmen shì liǎng gè rén.','Sí, somos dos personas.'],['A','他们呢？','Tāmen ne?','¿Y ellos?'],['B','他们是三个人。','Tāmen shì sān gè rén.','Ellos son tres personas.']])],
  words:[
   W('零','líng','Cero'),W('一','yī','1'),
   W('二','èr','2'),W('三','sān','3'),
   W('四','sì','4'),W('五','wǔ','5'),
   W('六','liù','6'),W('七','qī','7'),
   W('八','bā','8'),W('九','jiǔ','9'),
   W('十','shí','10'), W('百','bǎi','100'),
   W('千','qiān','1000'),W('万','wàn','10 000'),
   W('两','liǎng','2 (ante clasificador y grandes unidades)'),W('幺','yāo','1 (al dictar números)'),
   /* Necesarias para los diálogos */
  W('电话','diànhuà','Teléfono'), W('号码','hàomǎ','Número'),
  W('多少','duōshao','¿Cuánto? / ¿Qué número?')]},

 /* ───────── 4. PAÍSES ───────── */
 {name:'Países', notes:'markdown/Inicial_I/4_paises.md',
  dialogs:[
   DL('¿De qué país eres?',[['A','你好！你是哪国人？','Nǐ hǎo! Nǐ shì nǎ guó rén?','¡Hola! ¿De qué país eres?'],['B','我是西班牙人，你呢？','Wǒ shì Xībānyá rén, nǐ ne?','Soy español/a, ¿y tú?'],['A','我是中国人。','Wǒ shì Zhōngguó rén.','Soy chino/a.'],['B','很高兴认识你！','Hěn gāoxìng rènshi nǐ!','¡Encantado de conocerte!'],['A','认识你我也很高兴！','Rènshi nǐ wǒ yě hěn gāoxìng!','¡Yo también estoy encantado!']]),
   DL('Nacionalidades e idiomas',[['A','他是美国人吗？','Tā shì Měiguó rén ma?','¿Él es estadounidense?'],['B','他不是美国人，他是英国人。','Tā bú shì Měiguó rén, tā shì Yīngguó rén.','No es estadounidense, es británico.'],['A','她说汉语吗？','Tā shuō Hànyǔ ma?','¿Ella habla chino?'],['B','她说汉语，也说英语和法语。','Tā shuō Hànyǔ, yě shuō Yīngyǔ hé Fǎyǔ.','Habla chino, y también habla inglés y francés.'],['A','你是俄罗斯人吗？','Nǐ shì Éluósī rén ma?','¿Eres ruso/a?'],['B','我不是俄罗斯人，我是墨西哥人。','Wǒ bú shì Éluósī rén, wǒ shì Mòxīgē rén.','No soy ruso/a, soy mexicano/a.']])],
  words:[
   /* Caracteres clave */
   W('国','guó','País / reino'),W('人','rén','Persona'),
   W('语','yǔ','Lengua / idioma'),W('说','shuō','Hablar'),
   /* China */
   W('中国','Zhōngguó','China'),W('汉语','Hànyǔ','Idioma chino'),
   W('中文','Zhōngwén','Idioma chino'),
   /* España y Latinoamérica */
   W('加泰罗尼亚','Jiātàiluóníyà','Cataluña'), W('西班牙','Xībānyá','España'),
   W('葡萄牙','Pútáoyá','Portugal'), W('墨西哥','Mòxīgē','México'),
   /* Europa */
   W('美国','Měiguó','Estados Unidos'),   W('英国','Yīngguó','Reino Unido'),
   W('法国','Fǎguó','Francia'),   W('德国','Déguó','Alemania'),
   W('意大利','Yìdàlì','Italia'),   W('俄罗斯','Éluósī','Rusia'),
   /* Asia */
   W('日本','Rìběn','Japón'), W('韩国','Hánguó','Corea del Sur'),]},

   /* ───────── 5. FAMILIA ───────── */
 /* Pegar tras la unidad «Países» (añadir una coma al cierre de esa unidad) */
 {name:'La familia', notes:'markdown/Inicial_I/5_familia.md',
  dialogs:[
   DL('Mi familia',[['A','这是谁？','Zhè shì shéi?','¿Quién es?'],['B','这是我爸爸，这是我妈妈。','Zhè shì wǒ bàba, zhè shì wǒ māma.','Este es mi papá, esta es mi mamá.'],['A','你爸爸是老师吗？','Nǐ bàba shì lǎoshī ma?','¿Tu papá es profesor?'],['B','是，我爸爸是老师，我妈妈不是老师。','Shì, wǒ bàba shì lǎoshī, wǒ māma bú shì lǎoshī.','Sí, mi papá es profesor, mi mamá no es profesora.']]),
   DL('¿Cuántos sois?',[['A','你家有几口人？','Nǐ jiā yǒu jǐ kǒu rén?','¿Cuántas personas hay en tu familia?'],['B','我家有五口人。','Wǒ jiā yǒu wǔ kǒu rén.','En mi familia somos cinco.'],['A','都有谁？','Dōu yǒu shéi?','¿Quiénes?'],['B','爷爷、奶奶、爸爸、妈妈和我。','Yéye, nǎinai, bàba, māma hé wǒ.','Abuelo, abuela, papá, mamá y yo.']]),
   DL('Hermanos',[['A','你有哥哥吗？','Nǐ yǒu gēge ma?','¿Tienes hermano mayor?'],['B','我没有哥哥，我有一个姐姐。你呢？','Wǒ méiyǒu gēge, wǒ yǒu yí gè jiějie. Nǐ ne?','No tengo hermano mayor, tengo una hermana mayor. ¿Y tú?'],['A','我有两个弟弟，没有妹妹。','Wǒ yǒu liǎng gè dìdi, méiyǒu mèimei.','Tengo dos hermanos menores, no tengo hermana menor.']]),
   DL('Presentar a mamá',[['A','老师，这是我妈妈。','Lǎoshī, zhè shì wǒ māma.','Profesor, esta es mi mamá.'],['B','您好！很高兴认识您。','Nín hǎo! Hěn gāoxìng rènshi nín.','¡Hola! Encantado de conocerla.'],['C','认识您我也很高兴。','Rènshi nín wǒ yě hěn gāoxìng.','Yo también estoy encantada.']])],
  words:[
   W('家','jiā','Familia / casa'),W('父母','fùmǔ','Padres'),
   W('爸爸','bàba','Papá'),W('妈妈','māma','Mamá'),
   W('爷爷','yéye','Abuelo paterno'),W('奶奶','nǎinai','Abuela paterna'),
   W('外公','wàigōng','Abuelo materno'),W('外婆','wàipó','Abuela materna'),
   W('哥哥','gēge','Hermano mayor'),W('姐姐','jiějie','Hermana mayor'),
   W('弟弟','dìdi','Hermano menor'),W('妹妹','mèimei','Hermana menor'),
   W('儿子','érzi','Hijo'),W('女儿','nǚ’ér','Hija'),
   W('兄弟姐妹','xiōngdì jiěmèi','Hermanos (en general)'),  W('夫妻','fūqī','Matrimonio / esposos'), 
   W('丈夫','zhàngfu','Esposo'), W('妻子','qīzi','Esposa')]},

]}]};
