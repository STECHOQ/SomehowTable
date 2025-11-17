import SomehowTable from "../SomehowTable.js";
import generatedData from "./generated.js";

class main{

	constructor(){
		const self = this;

		self._filter = {
			paging: {
				page: 0,
				perPage: 10,
			},
			search: ''
		}

		self.init();
	}

	async init(){
		const self = this;

		const wrapper = document.getElementById("SomehowTable");
		self._shtbl = new SomehowTable(wrapper);

		self._shtbl.setSearch();
		self._shtbl.setHeader([
			{ key: 'counter', column: 'counter', alias: '#' },
			{ key: 'date', column: 'date', alias: 'Tanggal' },
			{ key: 'subject.name', column: 'farmer', alias: 'Nama' },
		]);

		self._shtbl.navigation.addEventListener('navigate', async function(e) {
			const { detail } = e;
			self._filter.paging.page = detail.page;

			await self.fetchData();
			await self.setData();
		});

		self._shtbl.search.addEventListener('word-search', async function(e) {
			const { detail } = e;
			self._filter.search = detail.value;
			self._filter.paging.page = 0;

			await self.fetchData();
			await self.setData();
		})

		await self.fetchData();
		await self.setData();
	}

	async setData(){
		const self = this;

		self._shtbl
			.clearBody()
			.setBody(self._list);

		if (self._paging) {
			self._shtbl
				.setPagination(self._paging, {
					singleNumber: self._isMobile
				})
				.setPaginationToCenter( self._isMobile )
		} else {
			self._shtbl.removePagination()
		}
	}

	// this one is only for simulation
	async fetchData(){
		const self = this;

		let data = generatedData;

		if(self._filter.search != ''){
			data = data.filter(it => it.subject.name.toLowerCase().includes(self._filter.search.toLowerCase()));
		}

		const startPoint = self._filter.paging.page * self._filter.paging.perPage;
		const endPoint = (self._filter.paging.page + 1) * self._filter.paging.perPage;

		self._list = data.slice(startPoint, endPoint);

		self._paging = {
			page: self._filter.paging.page,
			perPage: self._filter.paging.perPage,
			total: {
				page: Math.ceil(data.length / self._filter.paging.perPage) - 1,
				item: data.length
			}
		}
	}
}

new main();
