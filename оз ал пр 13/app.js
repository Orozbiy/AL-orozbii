let phones =[
	{brand:'Samsung', model:'S26Ultra',price:1200},
	{brand:"Iphone",model:'15 Pro',price:1000},
	{brand:'Huawei',model:'70Pure',price:800},
	{brand:'Poco',model:'X8Pro',price:560},
	
];

let izdoo =(prompt('Кайсы телефонду коргунуз келет ?'+'0(Samsung),1(Iphone),2(Huawei),3(Poco)'));

alert("Дукондо жаны телефон "+phones[izdoo].brand+''+phones[izdoo].model+' Баасы '+phones[izdoo].price+'$')

