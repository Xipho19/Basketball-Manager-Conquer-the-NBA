(function(){
/** Also serialized into generated classic scripts, before their first global access.
* Keep this function self-contained and compatible with Chrome WebView 62. */
function installEarlyRuntimeCompatibility() {
	const scope = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : undefined;
	if (scope && typeof scope.globalThis === "undefined") {
		Object.defineProperty(scope, "globalThis", {
			value: scope,
			configurable: true,
			writable: true
		});
	}
	if (typeof Object.fromEntries !== "function") {
		Object.defineProperty(Object, "fromEntries", {
			configurable: true,
			writable: true,
			value: function fromEntries(entries) {
				const result = {};
				for (const entry of entries) {
					if (entry === null || typeof entry !== "object" && typeof entry !== "function") {
						throw new TypeError("Object.fromEntries requires entry objects");
					}
					Object.defineProperty(result, entry[0], {
						value: entry[1],
						configurable: true,
						enumerable: true,
						writable: true
					});
				}
				return result;
			}
		});
	}
	function speciesConstructor(source, fallback) {
		const constructor = source.constructor;
		if (constructor === undefined) return fallback;
		if (constructor === null || typeof constructor !== "object" && typeof constructor !== "function") {
			throw new TypeError("Invalid constructor");
		}
		const species = typeof Symbol === "function" && Symbol.species ? constructor[Symbol.species] : undefined;
		if (species == null) return fallback;
		if (typeof species !== "function") throw new TypeError("Invalid species constructor");
		return species;
	}
	if (typeof Array.prototype.flat !== "function" || typeof Array.prototype.flatMap !== "function") {
		const lengthOf = (value) => Math.min(Math.max(Math.trunc(+value) || 0, 0), Number.MAX_SAFE_INTEGER);
		const flatten = (source, requestedDepth, mapper, receiver, mapping = false) => {
			const length = lengthOf(source.length);
			const depth = mapping ? 1 : requestedDepth === undefined ? 1 : Math.trunc(+requestedDepth) || 0;
			if (mapping && typeof mapper !== "function") throw new TypeError("flatMap requires a callback");
			const Constructor = Array.isArray(source) ? speciesConstructor(source, Array) : Array;
			const result = new Constructor(0);
			let targetIndex = 0;
			const visit = (values, count, remaining, applyMapper) => {
				for (let index = 0; index < count; index += 1) {
					// HasProperty includes inherited indices and skips sparse holes.
					if (!(index in values)) continue;
					const value = applyMapper ? mapper.call(receiver, values[index], index, source) : values[index];
					if (remaining > 0 && Array.isArray(value)) visit(value, lengthOf(value.length), remaining - 1, false);
					else {
						if (targetIndex >= Number.MAX_SAFE_INTEGER) throw new TypeError("Flattened array is too large");
						Object.defineProperty(result, targetIndex++, {
							value,
							configurable: true,
							enumerable: true,
							writable: true
						});
					}
				}
			};
			visit(source, length, depth, mapping);
			return result;
		};
		if (typeof Array.prototype.flat !== "function") {
			Object.defineProperty(Array.prototype, "flat", {
				configurable: true,
				writable: true,
				value: function flat(depth) {
					"use strict";
					if (this == null) throw new TypeError("Array.prototype.flat requires a receiver");
					return flatten(Object(this), depth);
				}
			});
		}
		if (typeof Array.prototype.flatMap !== "function") {
			Object.defineProperty(Array.prototype, "flatMap", {
				configurable: true,
				writable: true,
				value: function flatMap(mapper, receiver) {
					"use strict";
					if (this == null) throw new TypeError("Array.prototype.flatMap requires a receiver");
					return flatten(Object(this), 1, mapper, receiver, true);
				}
			});
		}
		if (typeof Symbol === "function" && Symbol.unscopables) {
			const unscopables = Array.prototype[Symbol.unscopables];
			if (unscopables) {
				unscopables.flat = true;
				unscopables.flatMap = true;
			}
		}
	}
	if (typeof Promise.prototype.finally !== "function") {
		Object.defineProperty(Promise.prototype, "finally", {
			configurable: true,
			writable: true,
			value: function finallyCompat(onFinally) {
				"use strict";
				if (this === null || typeof this !== "object" && typeof this !== "function") throw new TypeError("Promise.prototype.finally requires an object");
				const Constructor = speciesConstructor(this, Promise);
				if (typeof onFinally !== "function") return this.then(onFinally, onFinally);
				// PromiseResolve uses the species constructor, not an overridable .resolve.
				const cleanup = () => new Constructor((resolve) => resolve(onFinally()));
				return this.then((value) => cleanup().then(() => value), (reason) => cleanup().then(() => {
					throw reason;
				}));
			}
		});
	}
}
installEarlyRuntimeCompatibility();

})();
(function() {
	var d = {};
	d["playerDataset"] = (function() {
		const keys = [
			"canonicalPlayerId",
			"nbaPlayerId",
			"hupuPlayerId",
			"fullName",
			"aliases",
			"teamAbbreviation",
			"jerseyNumber",
			"position",
			"secondaryPosition",
			"positionSource",
			"age",
			"heightCm",
			"weightKg",
			"portraitPath",
			"season",
			"stats",
			"projection"
		], projectionKeys = [
			"attributes",
			"overall",
			"potential",
			"durability",
			"personalitySeed",
			"qualityFlags"
		], attributeKeys = [
			"shooting",
			"finishing",
			"playmaking",
			"perimeterDefense",
			"interiorDefense",
			"rebounding",
			"athleticism",
			"basketballIq"
		], qualityFlags = [
			[
				"HUPU_SALARY_AGE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"BIRTHDATE_VERIFIED",
				"ENGINE_BASIC_STATS_ESTIMATE",
				"NBA_2K27_PROFILE_UNAVAILABLE"
			],
			[
				"BIRTHDATE_VERIFIED",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"BIRTHDATE_VERIFIED",
				"ENGINE_BASIC_STATS_ESTIMATE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			["BIRTHDATE_VERIFIED", "NBA_2K27_PROFILE_UNAVAILABLE"],
			[
				"BIRTHDATE_VERIFIED",
				"ENGINE_POSITIONAL_ESTIMATE",
				"NBA_2K27_PROFILE_UNAVAILABLE"
			],
			[
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"HUPU_SALARY_AGE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			["HUPU_SALARY_AGE", "NBA_2K27_PROFILE_UNAVAILABLE"],
			[
				"BIRTHDATE_VERIFIED",
				"ENGINE_POSITIONAL_ESTIMATE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"BIRTHDATE_VERIFIED",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"HUPU_SALARY_AGE",
				"USER_CONFIRMED_OPENING_OVR_2026_11_14",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"NBA_OFFICIAL_HEIGHT_UNAVAILABLE",
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"BIRTHDATE_VERIFIED",
				"ENGINE_POSITIONAL_ESTIMATE",
				"NBA_2K27_PROFILE_UNAVAILABLE"
			],
			[
				"NBA_OFFICIAL_HEIGHT_UNAVAILABLE",
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"BIRTHDATE_VERIFIED",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"NBA_OFFICIAL_HEIGHT_UNAVAILABLE",
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"BIRTHDATE_VERIFIED",
				"ENGINE_POSITIONAL_ESTIMATE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			],
			[
				"NBA_OFFICIAL_HEIGHT_UNAVAILABLE",
				"NBA_OFFICIAL_WEIGHT_UNAVAILABLE",
				"HUPU_SALARY_AGE",
				"NBA_2K27_FULL_PROFILE",
				"NBA_2K27_API_SNAPSHOT"
			]
		], rows = [
			[
				"nba:2544",
				"2544",
				null,
				"LeBron James",
				[],
				"PHI",
				"23",
				"PF",
				"PG",
				"NBA2K",
				41,
				205.74,
				113.3980925,
				"./player-portraits/nba-2544.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.3,
						"FG3A": 4.1,
						"GP": 60,
						"MIN": 33.2,
						"STL": 1.2,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .262 }
				},
				[
					[
						81,
						89,
						86,
						67,
						70,
						65,
						80,
						80
					],
					90,
					90,
					74,
					"nba-official-2544-2026-09-23",
					0
				]
			],
			[
				"nba:201142",
				"201142",
				null,
				"Kevin Durant",
				[],
				"HOU",
				"7",
				"SF",
				"SG",
				"NBA2K",
				37,
				210.82,
				108.8621688,
				"./player-portraits/nba-201142.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.6,
						"FG3A": 5.8,
						"GP": 78,
						"MIN": 36.4,
						"STL": .8,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .263 }
				},
				[
					[
						92,
						83,
						81,
						68,
						71,
						54,
						80,
						81
					],
					92,
					92,
					82,
					"nba-official-201142-2026-09-23",
					0
				]
			],
			[
				"nba:201143",
				"201143",
				null,
				"Al Horford",
				[],
				"GSW",
				"20",
				"C",
				"PF",
				"NBA2K",
				40,
				203.2,
				108.8621688,
				"./player-portraits/nba-201143.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 4.6,
						"GP": 45,
						"MIN": 21.5,
						"STL": .7,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .163 }
				},
				[
					[
						72,
						75,
						62,
						68,
						85,
						65,
						71,
						70
					],
					76,
					76,
					66,
					"nba-official-201143-2026-09-23",
					0
				]
			],
			[
				"nba:201144",
				"201144",
				null,
				"Mike Conley",
				[],
				"BOS",
				"44",
				"PG",
				null,
				"NBA2K",
				38,
				185.42000000000002,
				79.37866475,
				"./player-portraits/nba-201144.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 3.1,
						"GP": 54,
						"MIN": 18.4,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .113 }
				},
				[
					[
						72,
						52,
						80,
						72,
						51,
						41,
						77,
						73
					],
					75,
					75,
					76,
					"nba-official-201144-2026-09-23",
					0
				]
			],
			[
				"nba:201572",
				"201572",
				null,
				"Brook Lopez",
				[],
				"LAC",
				"11",
				"C",
				null,
				"NBA2K",
				38,
				215.9,
				127.91304834,
				"./player-portraits/nba-201572.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 4.2,
						"GP": 75,
						"MIN": 21.8,
						"STL": .6,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						79,
						73,
						43,
						57,
						79,
						66,
						66,
						75
					],
					79,
					79,
					78,
					"nba-official-201572-2026-09-23",
					0
				]
			],
			[
				"nba:201599",
				"201599",
				null,
				"DeAndre Jordan",
				[],
				"NOP",
				"6",
				"C",
				null,
				"NBA2K",
				38,
				210.82,
				120.20197805000001,
				"./player-portraits/nba-201599.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.7,
						"FG3A": 0,
						"GP": 12,
						"MIN": 16.6,
						"STL": .3,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .098 }
				},
				[
					[
						36,
						62,
						36,
						53,
						73,
						93,
						76,
						58
					],
					74,
					74,
					75,
					"nba-official-201599-2026-09-23",
					0
				]
			],
			[
				"nba:201935",
				"201935",
				null,
				"James Harden",
				[],
				"CLE",
				"1",
				"PG",
				"SG",
				"NBA2K",
				37,
				195.58,
				99.79032140000001,
				"./player-portraits/nba-201935.png",
				"2026-27",
				{
					"base": {
						"FGA": 16,
						"FG3A": 8.2,
						"GP": 70,
						"MIN": 34.8,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .279 }
				},
				[
					[
						82,
						72,
						86,
						65,
						61,
						49,
						81,
						73
					],
					85,
					85,
					82,
					"nba-official-201935-2026-09-23",
					0
				]
			],
			[
				"nba:201939",
				"201939",
				null,
				"Stephen Curry",
				[],
				"GSW",
				"30",
				"PG",
				"SG",
				"NBA2K",
				38,
				187.96,
				83.91458845000001,
				"./player-portraits/nba-201939.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.6,
						"FG3A": 11.3,
						"GP": 43,
						"MIN": 30.9,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .308 }
				},
				[
					[
						95,
						64,
						88,
						71,
						45,
						51,
						79,
						80
					],
					95,
					95,
					70,
					"nba-official-201939-2026-09-23",
					0
				]
			],
			[
				"nba:201942",
				"201942",
				null,
				"DeMar DeRozan",
				[],
				"DEN",
				"10",
				"SG",
				"SF",
				"NBA2K",
				37,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-201942.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.1,
						"FG3A": 1.9,
						"GP": 77,
						"MIN": 31.2,
						"STL": 1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .222 }
				},
				[
					[
						80,
						82,
						75,
						57,
						57,
						41,
						79,
						68
					],
					79,
					79,
					83,
					"nba-official-201942-2026-09-23",
					0
				]
			],
			[
				"nba:201949",
				"201949",
				null,
				"James Johnson",
				[],
				"IND",
				"16",
				"SF",
				null,
				"INFERRED",
				39,
				200.66,
				108.8621688,
				"./player-portraits/nba-201949.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						60,
						60,
						58,
						60,
						58,
						60,
						59,
						59
					],
					59,
					59,
					77,
					"nba-official-201949-2026-09-23",
					1
				]
			],
			[
				"nba:201950",
				"201950",
				null,
				"Jrue Holiday",
				[],
				"POR",
				"5",
				"SG",
				"SF",
				"NBA2K",
				36,
				193.04,
				99.79032140000001,
				"./player-portraits/nba-201950.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.4,
						"FG3A": 6.8,
						"GP": 53,
						"MIN": 29.4,
						"STL": 1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .227 }
				},
				[
					[
						80,
						66,
						78,
						83,
						65,
						48,
						79,
						79
					],
					81,
					81,
					74,
					"nba-official-201950-2026-09-23",
					0
				]
			],
			[
				"nba:202331",
				"202331",
				null,
				"Paul George",
				[],
				"BOS",
				"8",
				"SF",
				"PF",
				"NBA2K",
				36,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-202331.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.9,
						"FG3A": 6.9,
						"GP": 37,
						"MIN": 30.7,
						"STL": 1.7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .229 }
				},
				[
					[
						86,
						75,
						77,
						81,
						68,
						58,
						80,
						76
					],
					85,
					85,
					73,
					"nba-official-202331-2026-09-23",
					0
				]
			],
			[
				"nba:202681",
				"202681",
				null,
				"Kyrie Irving",
				[],
				"DAL",
				"11",
				"PG",
				"SG",
				"NBA2K",
				34,
				187.96,
				88.45051215000001,
				"./player-portraits/nba-202681.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						90,
						67,
						84,
						65,
						47,
						45,
						78,
						72
					],
					88,
					88,
					53,
					"nba-official-202681-2026-09-23",
					0
				]
			],
			[
				"nba:202691",
				"202691",
				null,
				"Klay Thompson",
				[],
				"MIA",
				"11",
				"SG",
				"SF",
				"NBA2K",
				36,
				195.58,
				99.79032140000001,
				"./player-portraits/nba-202691.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.6,
						"FG3A": 7.6,
						"GP": 69,
						"MIN": 21.7,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .214 }
				},
				[
					[
						86,
						65,
						60,
						60,
						66,
						34,
						74,
						70
					],
					80,
					80,
					79,
					"nba-official-202691-2026-09-23",
					0
				]
			],
			[
				"nba:202695",
				"202695",
				null,
				"Kawhi Leonard",
				[],
				"TOR",
				"2",
				"SF",
				"PF",
				"NBA2K",
				35,
				198.12,
				102.05828325,
				"./player-portraits/nba-202695.png",
				"2026-27",
				{
					"base": {
						"FGA": 19.4,
						"FG3A": 6.8,
						"GP": 65,
						"MIN": 32.1,
						"STL": 1.9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .326 }
				},
				[
					[
						92,
						84,
						80,
						90,
						76,
						63,
						83,
						89
					],
					93,
					93,
					72,
					"nba-official-202695-2026-09-23",
					0
				]
			],
			[
				"nba:202696",
				"202696",
				null,
				"Nikola Vučević",
				[],
				"ORL",
				"9",
				"C",
				null,
				"NBA2K",
				35,
				205.74,
				120.20197805000001,
				"./player-portraits/nba-202696.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.5,
						"FG3A": 4.2,
						"GP": 64,
						"MIN": 28.4,
						"STL": .6,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .213 }
				},
				[
					[
						71,
						78,
						58,
						46,
						65,
						77,
						65,
						62
					],
					75,
					75,
					78,
					"nba-official-202696-2026-09-23",
					0
				]
			],
			[
				"nba:202699",
				"202699",
				null,
				"Tobias Harris",
				[],
				"SAS",
				"23",
				"PF",
				"SF",
				"NBA2K",
				34,
				203.2,
				102.51187562000001,
				"./player-portraits/nba-202699.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.5,
						"FG3A": 3.5,
						"GP": 63,
						"MIN": 27.7,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						82,
						80,
						70,
						62,
						64,
						59,
						77,
						68
					],
					81,
					81,
					80,
					"nba-official-202699-2026-09-23",
					0
				]
			],
			[
				"nba:202710",
				"202710",
				null,
				"Jimmy Butler III",
				[],
				"GSW",
				"10",
				"SF",
				"PF",
				"NBA2K",
				37,
				198.12,
				104.32624510000001,
				"./player-portraits/nba-202710.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.2,
						"FG3A": 2.2,
						"GP": 38,
						"MIN": 31.1,
						"STL": 1.4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .226 }
				},
				[
					[
						79,
						79,
						83,
						82,
						72,
						57,
						88,
						77
					],
					85,
					85,
					67,
					"nba-official-202710-2026-09-23",
					0
				]
			],
			[
				"nba:203076",
				"203076",
				null,
				"Anthony Davis",
				[],
				"WAS",
				"23",
				"PF",
				"C",
				"NBA2K",
				33,
				208.28,
				114.75886961,
				"./player-portraits/nba-203076.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.7,
						"FG3A": 1.9,
						"GP": 20,
						"MIN": 31.3,
						"STL": 1.1,
						"BLK": 1.7
					},
					"advanced": { "USG_PCT": .272 }
				},
				[
					[
						83,
						86,
						65,
						78,
						88,
						78,
						84,
						85
					],
					92,
					92,
					65,
					"nba-official-203076-2026-09-23",
					0
				]
			],
			[
				"nba:203078",
				"203078",
				null,
				"Bradley Beal",
				[],
				"LAC",
				"0",
				"SG",
				null,
				"NBA2K",
				33,
				193.04,
				93.89362059,
				"./player-portraits/nba-203078.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": 3.2,
						"GP": 6,
						"MIN": 20.2,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .224 }
				},
				[
					[
						78,
						69,
						73,
						51,
						51,
						43,
						78,
						60
					],
					76,
					76,
					56,
					"nba-official-203078-2026-09-23",
					0
				]
			],
			[
				"nba:203081",
				"203081",
				null,
				"Damian Lillard",
				[],
				"POR",
				"0",
				"SG",
				"PG",
				"NBA2K",
				36,
				187.96,
				90.718474,
				"./player-portraits/nba-203081.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						87,
						64,
						83,
						63,
						47,
						43,
						86,
						72
					],
					87,
					87,
					54,
					"nba-official-203081-2026-09-23",
					0
				]
			],
			[
				"nba:203083",
				"203083",
				null,
				"Andre Drummond",
				[],
				"NYK",
				"0",
				"C",
				null,
				"NBA2K",
				33,
				210.82,
				126.55227123,
				"./player-portraits/nba-203083.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.3,
						"FG3A": 1.4,
						"GP": 63,
						"MIN": 19.5,
						"STL": .6,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .143 }
				},
				[
					[
						66,
						71,
						53,
						56,
						78,
						96,
						74,
						63
					],
					78,
					78,
					77,
					"nba-official-203083-2026-09-23",
					0
				]
			],
			[
				"nba:203084",
				"203084",
				null,
				"Harrison Barnes",
				[],
				"SAS",
				"40",
				"PF",
				"SF",
				"NBA2K",
				34,
				200.66,
				102.05828325,
				"./player-portraits/nba-203084.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.5,
						"FG3A": 4.6,
						"GP": 77,
						"MIN": 25.8,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .144 }
				},
				[
					[
						75,
						75,
						63,
						60,
						62,
						35,
						80,
						64
					],
					76,
					76,
					85,
					"nba-official-203084-2026-09-23",
					0
				]
			],
			[
				"nba:203110",
				"203110",
				null,
				"Draymond Green",
				[],
				"GSW",
				"23",
				"C",
				"PF",
				"NBA2K",
				36,
				198.12,
				104.32624510000001,
				"./player-portraits/nba-203110.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 4.6,
						"GP": 68,
						"MIN": 27.5,
						"STL": .9,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .158 }
				},
				[
					[
						63,
						64,
						79,
						83,
						87,
						59,
						80,
						68
					],
					79,
					79,
					78,
					"nba-official-203110-2026-09-23",
					0
				]
			],
			[
				"nba:203114",
				"203114",
				null,
				"Khris Middleton",
				[],
				"WAS",
				"20",
				"PF",
				"SF",
				"NBA2K",
				35,
				200.66,
				100.69750614,
				"./player-portraits/nba-203114.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.6,
						"FG3A": 3,
						"GP": 63,
						"MIN": 22.8,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .198 }
				},
				[
					[
						74,
						71,
						72,
						66,
						63,
						54,
						73,
						65
					],
					75,
					75,
					73,
					"nba-official-203114-2026-09-23",
					0
				]
			],
			[
				"nba:203468",
				"203468",
				null,
				"CJ McCollum",
				[],
				"ATL",
				"3",
				"PG",
				"SG",
				"NBA2K",
				35,
				190.5,
				86.1825503,
				"./player-portraits/nba-203468.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.2,
						"FG3A": 6.7,
						"GP": 76,
						"MIN": 29.8,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .247 }
				},
				[
					[
						83,
						59,
						78,
						64,
						53,
						46,
						83,
						72
					],
					82,
					82,
					82,
					"nba-official-203468-2026-09-23",
					0
				]
			],
			[
				"nba:203471",
				"203471",
				null,
				"Dennis Schröder",
				[],
				"CHA",
				"8",
				"PG",
				"SG",
				"NBA2K",
				33,
				185.42000000000002,
				79.37866475,
				"./player-portraits/nba-203471.png",
				"2026-27",
				{
					"base": {
						"FGA": 9,
						"FG3A": 3.3,
						"GP": 70,
						"MIN": 24.2,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						75,
						56,
						82,
						65,
						47,
						45,
						80,
						71
					],
					76,
					76,
					81,
					"nba-official-203471-2026-09-23",
					0
				]
			],
			[
				"nba:203484",
				"203484",
				null,
				"Kentavious Caldwell-Pope",
				[],
				"PHI",
				"3",
				"SF",
				"SG",
				"NBA2K",
				33,
				195.58,
				92.53284348000001,
				"./player-portraits/nba-203484.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 3.4,
						"GP": 51,
						"MIN": 21.3,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .173 }
				},
				[
					[
						74,
						63,
						65,
						75,
						60,
						46,
						79,
						65
					],
					76,
					76,
					76,
					"nba-official-203484-2026-09-23",
					0
				]
			],
			[
				"nba:203497",
				"203497",
				null,
				"Rudy Gobert",
				[],
				"MIN",
				"27",
				"C",
				null,
				"NBA2K",
				34,
				215.9,
				117.02683146000001,
				"./player-portraits/nba-203497.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": .1,
						"GP": 76,
						"MIN": 31.3,
						"STL": .8,
						"BLK": 1.6
					},
					"advanced": { "USG_PCT": .127 }
				},
				[
					[
						49,
						69,
						46,
						67,
						89,
						89,
						72,
						73
					],
					84,
					84,
					83,
					"nba-official-203497-2026-09-23",
					0
				]
			],
			[
				"nba:203500",
				"203500",
				null,
				"Steven Adams",
				[],
				"HOU",
				"12",
				"C",
				null,
				"NBA2K",
				33,
				210.82,
				120.20197805000001,
				"./player-portraits/nba-203500.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": 0,
						"GP": 32,
						"MIN": 22.8,
						"STL": .7,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .116 }
				},
				[
					[
						47,
						69,
						50,
						60,
						77,
						83,
						68,
						60
					],
					74,
					74,
					63,
					"nba-official-203500-2026-09-23",
					2
				]
			],
			[
				"nba:203501",
				"203501",
				null,
				"Tim Hardaway Jr.",
				[],
				"MIA",
				"10",
				"SG",
				"SF",
				"NBA2K",
				34,
				195.58,
				92.98643585,
				"./player-portraits/nba-203501.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.7,
						"FG3A": 6.9,
						"GP": 80,
						"MIN": 26.6,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						72,
						62,
						70,
						56,
						47,
						41,
						74,
						64
					],
					75,
					75,
					82,
					"nba-official-203501-2026-09-23",
					0
				]
			],
			[
				"nba:203507",
				"203507",
				null,
				"Giannis Antetokounmpo",
				[],
				"MIA",
				"7",
				"PF",
				"C",
				"NBA2K",
				31,
				210.82,
				110.22294591,
				"./player-portraits/nba-203507.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.6,
						"FG3A": 1.3,
						"GP": 36,
						"MIN": 28.9,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .358 }
				},
				[
					[
						73,
						90,
						85,
						80,
						88,
						87,
						91,
						93
					],
					96,
					96,
					70,
					"nba-official-203507-2026-09-23",
					0
				]
			],
			[
				"nba:203897",
				"203897",
				null,
				"Zach LaVine",
				[],
				"SAC",
				"8",
				"SG",
				"SF",
				"NBA2K",
				31,
				195.58,
				90.718474,
				"./player-portraits/nba-203897.png",
				"2026-27",
				{
					"base": {
						"FGA": 14,
						"FG3A": 6.5,
						"GP": 39,
						"MIN": 31.4,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .234 }
				},
				[
					[
						85,
						80,
						73,
						50,
						50,
						44,
						80,
						63
					],
					83,
					83,
					71,
					"nba-official-203897-2026-09-23",
					0
				]
			],
			[
				"nba:203901",
				"203901",
				null,
				"Elfrid Payton",
				[],
				"SAC",
				"4",
				"SG",
				null,
				"INFERRED",
				32,
				190.5,
				88.45051215000001,
				"./player-portraits/nba-203901.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						62,
						73,
						62,
						55,
						61,
						62,
						61
					],
					64,
					64,
					75,
					"nba-official-203901-2026-09-23",
					1
				]
			],
			[
				"nba:203903",
				"203903",
				null,
				"Jordan Clarkson",
				[],
				"NYK",
				"00",
				"SG",
				"SF",
				"NBA2K",
				34,
				195.58,
				87.99691978,
				"./player-portraits/nba-203903.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.3,
						"FG3A": 3,
						"GP": 72,
						"MIN": 17.8,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .203 }
				},
				[
					[
						75,
						64,
						72,
						49,
						45,
						55,
						76,
						60
					],
					76,
					76,
					79,
					"nba-official-203903-2026-09-23",
					0
				]
			],
			[
				"nba:203914",
				"203914",
				null,
				"Gary Harris",
				[],
				"DET",
				"11",
				"SG",
				"SF",
				"NBA2K",
				32,
				193.04,
				95.2543977,
				"./player-portraits/nba-203914.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.2,
						"FG3A": 1.4,
						"GP": 48,
						"MIN": 13.8,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .082 }
				},
				[
					[
						71,
						61,
						69,
						72,
						66,
						43,
						75,
						64
					],
					71,
					71,
					72,
					"nba-official-203914-2026-09-23",
					0
				]
			],
			[
				"nba:203924",
				"203924",
				null,
				"Jerami Grant",
				[],
				"MEM",
				"9",
				"PF",
				"SF",
				"NBA2K",
				32,
				200.66,
				96.61517481,
				"./player-portraits/nba-203924.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.8,
						"FG3A": 6.1,
						"GP": 57,
						"MIN": 29.7,
						"STL": .7,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .228 }
				},
				[
					[
						76,
						75,
						68,
						65,
						73,
						40,
						81,
						74
					],
					78,
					78,
					74,
					"nba-official-203924-2026-09-23",
					0
				]
			],
			[
				"nba:203932",
				"203932",
				null,
				"Aaron Gordon",
				[],
				"DEN",
				"32",
				"PF",
				"C",
				"NBA2K",
				31,
				203.2,
				106.59420695,
				"./player-portraits/nba-203932.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.1,
						"FG3A": 4.4,
						"GP": 36,
						"MIN": 27.9,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .213 }
				},
				[
					[
						70,
						73,
						59,
						76,
						75,
						55,
						83,
						71
					],
					80,
					80,
					68,
					"nba-official-203932-2026-09-23",
					0
				]
			],
			[
				"nba:203935",
				"203935",
				null,
				"Marcus Smart",
				[],
				"HOU",
				"36",
				"SG",
				"PG",
				"NBA2K",
				32,
				190.5,
				99.79032140000001,
				"./player-portraits/nba-203935.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 4.7,
						"GP": 62,
						"MIN": 28.5,
						"STL": 1.4,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .151 }
				},
				[
					[
						76,
						60,
						70,
						83,
						68,
						47,
						83,
						76
					],
					78,
					78,
					73,
					"nba-official-203935-2026-09-23",
					0
				]
			],
			[
				"nba:203937",
				"203937",
				null,
				"Kyle Anderson",
				[],
				"TOR",
				"12",
				"PF",
				"C",
				"NBA2K",
				33,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-203937.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.7,
						"FG3A": .3,
						"GP": 43,
						"MIN": 19.8,
						"STL": 1,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						65,
						66,
						75,
						77,
						67,
						57,
						71,
						68
					],
					73,
					73,
					77,
					"nba-official-203937-2026-09-23",
					0
				]
			],
			[
				"nba:203944",
				"203944",
				null,
				"Julius Randle",
				[],
				"BKN",
				"30",
				"PF",
				"C",
				"NBA2K",
				31,
				205.74,
				113.3980925,
				"./player-portraits/nba-203944.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.3,
						"FG3A": 4.4,
						"GP": 79,
						"MIN": 33,
						"STL": 1.1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .258 }
				},
				[
					[
						79,
						87,
						74,
						64,
						68,
						62,
						81,
						72
					],
					83,
					83,
					84,
					"nba-official-203944-2026-09-23",
					0
				]
			],
			[
				"nba:203952",
				"203952",
				null,
				"Andrew Wiggins",
				[],
				"MIA",
				"22",
				"SF",
				"PF",
				"NBA2K",
				31,
				198.12,
				89.35769689,
				"./player-portraits/nba-203952.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.1,
						"FG3A": 4.9,
						"GP": 68,
						"MIN": 30.3,
						"STL": 1.1,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .194 }
				},
				[
					[
						75,
						76,
						65,
						64,
						64,
						45,
						84,
						65
					],
					78,
					78,
					82,
					"nba-official-203952-2026-09-23",
					0
				]
			],
			[
				"nba:203954",
				"203954",
				null,
				"Joel Embiid",
				[],
				"PHI",
				"21",
				"C",
				null,
				"NBA2K",
				32,
				213.36,
				122.4699399,
				"./player-portraits/nba-203954.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.3,
						"FG3A": 4.2,
						"GP": 38,
						"MIN": 31.6,
						"STL": .6,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .336 }
				},
				[
					[
						83,
						89,
						67,
						65,
						81,
						80,
						67,
						79
					],
					90,
					90,
					63,
					"nba-official-203954-2026-09-23",
					0
				]
			],
			[
				"nba:203991",
				"203991",
				null,
				"Clint Capela",
				[],
				"HOU",
				"30",
				"C",
				null,
				"NBA2K",
				32,
				208.28,
				116.11964672,
				"./player-portraits/nba-203991.png",
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 0,
						"GP": 75,
						"MIN": 12.3,
						"STL": .5,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .133 }
				},
				[
					[
						43,
						68,
						37,
						62,
						85,
						86,
						67,
						57
					],
					74,
					74,
					78,
					"nba-official-203991-2026-09-23",
					2
				]
			],
			[
				"nba:203992",
				"203992",
				null,
				"Bogdan Bogdanović",
				[],
				"HOU",
				"31",
				"SF",
				"SG",
				"NBA2K",
				34,
				195.58,
				102.05828325,
				"./player-portraits/nba-203992.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 4.1,
						"GP": 23,
						"MIN": 19.7,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .185 }
				},
				[
					[
						79,
						67,
						69,
						52,
						46,
						41,
						75,
						60
					],
					76,
					76,
					71,
					"nba-official-203992-2026-09-23",
					0
				]
			],
			[
				"nba:203994",
				"203994",
				null,
				"Jusuf Nurkić",
				[],
				"UTA",
				"30",
				"C",
				null,
				"NBA2K",
				32,
				210.82,
				131.5417873,
				"./player-portraits/nba-203994.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.7,
						"FG3A": 1.7,
						"GP": 41,
						"MIN": 26.4,
						"STL": 1.3,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .186 }
				},
				[
					[
						75,
						76,
						59,
						60,
						71,
						86,
						65,
						68
					],
					76,
					76,
					67,
					"nba-official-203994-2026-09-23",
					0
				]
			],
			[
				"nba:203999",
				"203999",
				null,
				"Nikola Jokić",
				[],
				"DEN",
				"15",
				"C",
				null,
				"NBA2K",
				31,
				210.82,
				128.82023308,
				"./player-portraits/nba-203999.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.4,
						"FG3A": 4.5,
						"GP": 65,
						"MIN": 34.8,
						"STL": 1.4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .289 }
				},
				[
					[
						89,
						91,
						86,
						72,
						80,
						81,
						75,
						87
					],
					96,
					96,
					81,
					"nba-official-203999-2026-09-23",
					0
				]
			],
			[
				"nba:204001",
				"204001",
				null,
				"Kristaps Porziņģis",
				[],
				"GSW",
				"7",
				"C",
				null,
				"NBA2K",
				31,
				218.44,
				108.8621688,
				"./player-portraits/nba-204001.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.1,
						"FG3A": 5,
						"GP": 32,
						"MIN": 24,
						"STL": .6,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .265 }
				},
				[
					[
						83,
						83,
						56,
						55,
						75,
						62,
						72,
						62
					],
					81,
					81,
					68,
					"nba-official-204001-2026-09-23",
					0
				]
			],
			[
				"nba:204456",
				"204456",
				null,
				"T.J. McConnell",
				[],
				"IND",
				"9",
				"PG",
				null,
				"NBA2K",
				34,
				185.42000000000002,
				86.1825503,
				"./player-portraits/nba-204456.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": .9,
						"GP": 56,
						"MIN": 17.2,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .227 }
				},
				[
					[
						80,
						60,
						87,
						82,
						55,
						60,
						75,
						77
					],
					79,
					79,
					74,
					"nba-official-204456-2026-09-23",
					0
				]
			],
			[
				"nba:1626145",
				"1626145",
				null,
				"Tyus Jones",
				[],
				"DEN",
				"5",
				"PG",
				null,
				"NBA2K",
				30,
				182.88,
				88.90410452,
				"./player-portraits/nba-1626145.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 2,
						"GP": 67,
						"MIN": 14.6,
						"STL": .6,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .103 }
				},
				[
					[
						71,
						57,
						81,
						66,
						40,
						35,
						69,
						65
					],
					73,
					73,
					81,
					"nba-official-1626145-2026-09-23",
					2
				]
			],
			[
				"nba:1626156",
				"1626156",
				null,
				"D'Angelo Russell",
				[],
				"MEM",
				"5",
				"PG",
				"SG",
				"NBA2K",
				30,
				190.5,
				87.54332741,
				"./player-portraits/nba-1626156.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.9,
						"FG3A": 4.3,
						"GP": 26,
						"MIN": 19,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .261 }
				},
				[
					[
						73,
						64,
						83,
						49,
						44,
						47,
						72,
						54
					],
					73,
					73,
					79,
					"nba-official-1626156-2026-09-23",
					0
				]
			],
			[
				"nba:1626157",
				"1626157",
				null,
				"Karl-Anthony Towns",
				[],
				"NYK",
				"32",
				"C",
				"PF",
				"NBA2K",
				30,
				213.36,
				112.49090776,
				"./player-portraits/nba-1626157.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.8,
						"FG3A": 4.1,
						"GP": 75,
						"MIN": 31,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .251 }
				},
				[
					[
						85,
						86,
						71,
						54,
						70,
						89,
						83,
						79
					],
					93,
					93,
					84,
					"nba-official-1626157-2026-09-23",
					0
				]
			],
			[
				"nba:1626162",
				"1626162",
				null,
				"Kelly Oubre Jr.",
				[],
				"IND",
				"10",
				"SG",
				"SF",
				"NBA2K",
				30,
				203.2,
				95.2543977,
				"./player-portraits/nba-1626162.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.9,
						"FG3A": 4.8,
						"GP": 50,
						"MIN": 31.5,
						"STL": 1.4,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .179 }
				},
				[
					[
						78,
						71,
						67,
						65,
						60,
						47,
						79,
						70
					],
					77,
					77,
					74,
					"nba-official-1626162-2026-09-23",
					0
				]
			],
			[
				"nba:1626164",
				"1626164",
				null,
				"Devin Booker",
				[],
				"PHX",
				"15",
				"SG",
				"PG",
				"NBA2K",
				29,
				195.58,
				93.44002822,
				"./player-portraits/nba-1626164.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.7,
						"FG3A": 5.8,
						"GP": 64,
						"MIN": 33.5,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .307 }
				},
				[
					[
						91,
						81,
						82,
						68,
						60,
						40,
						83,
						80
					],
					92,
					92,
					83,
					"nba-official-1626164-2026-09-23",
					0
				]
			],
			[
				"nba:1626167",
				"1626167",
				null,
				"Myles Turner",
				[],
				"MIL",
				"3",
				"C",
				null,
				"NBA2K",
				30,
				210.82,
				113.3980925,
				"./player-portraits/nba-1626167.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.1,
						"FG3A": 5.4,
						"GP": 71,
						"MIN": 26.9,
						"STL": .7,
						"BLK": 1.6
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						71,
						72,
						43,
						65,
						86,
						63,
						72,
						67
					],
					77,
					77,
					83,
					"nba-official-1626167-2026-09-23",
					0
				]
			],
			[
				"nba:1626168",
				"1626168",
				null,
				"Trey Lyles",
				[],
				"MIN",
				"41",
				"PF",
				"C",
				"NBA2K",
				30,
				205.74,
				106.14061458,
				"./player-portraits/nba-1626168.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						76,
						74,
						55,
						44,
						61,
						60,
						69,
						66
					],
					75,
					75,
					76,
					"nba-official-1626168-2026-09-23",
					0
				]
			],
			[
				"nba:1626171",
				"1626171",
				null,
				"Bobby Portis Jr.",
				[],
				"MIA",
				"95",
				"C",
				"PF",
				"NBA2K",
				31,
				205.74,
				113.3980925,
				"./player-portraits/nba-1626171.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.2,
						"FG3A": 4.4,
						"GP": 67,
						"MIN": 24.2,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .225 }
				},
				[
					[
						73,
						78,
						52,
						54,
						72,
						73,
						74,
						63
					],
					78,
					78,
					81,
					"nba-official-1626171-2026-09-23",
					0
				]
			],
			[
				"nba:1626172",
				"1626172",
				null,
				"Kevon Looney",
				[],
				"LAL",
				"55",
				"C",
				null,
				"NBA2K",
				30,
				205.74,
				100.69750614,
				"./player-portraits/nba-1626172.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": .6,
						"GP": 21,
						"MIN": 14.6,
						"STL": .4,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .096 }
				},
				[
					[
						52,
						67,
						58,
						57,
						72,
						83,
						74,
						55
					],
					71,
					71,
					77,
					"nba-official-1626172-2026-09-23",
					0
				]
			],
			[
				"nba:1626181",
				"1626181",
				null,
				"Norman Powell",
				[],
				"CHI",
				"24",
				"SG",
				"SF",
				"NBA2K",
				33,
				190.5,
				97.52235955,
				"./player-portraits/nba-1626181.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.4,
						"FG3A": 7.1,
						"GP": 58,
						"MIN": 29.6,
						"STL": 1.1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .262 }
				},
				[
					[
						82,
						65,
						72,
						76,
						56,
						41,
						80,
						78
					],
					83,
					83,
					76,
					"nba-official-1626181-2026-09-23",
					0
				]
			],
			[
				"nba:1626192",
				"1626192",
				null,
				"Pat Connaughton",
				[],
				"CHA",
				"21",
				"SG",
				"SF",
				"NBA2K",
				33,
				195.58,
				94.80080533,
				"./player-portraits/nba-1626192.png",
				"2026-27",
				{
					"base": {
						"FGA": 2,
						"FG3A": 1.2,
						"GP": 42,
						"MIN": 7.1,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .15 }
				},
				[
					[
						68,
						63,
						69,
						63,
						52,
						57,
						76,
						64
					],
					71,
					71,
					73,
					"nba-official-1626192-2026-09-23",
					2
				]
			],
			[
				"nba:1626204",
				"1626204",
				null,
				"Larry Nance Jr.",
				[],
				"IND",
				"22",
				"C",
				"PF",
				"NBA2K",
				33,
				198.12,
				111.13013065000001,
				"./player-portraits/nba-1626204.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.5,
						"FG3A": 1.8,
						"GP": 35,
						"MIN": 12.8,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .137 }
				},
				[
					[
						71,
						73,
						61,
						68,
						73,
						57,
						73,
						66
					],
					72,
					72,
					67,
					"nba-official-1626204-2026-09-23",
					0
				]
			],
			[
				"nba:1626209",
				"1626209",
				null,
				"Mario Hezonja",
				[],
				"CLE",
				"33",
				"PF",
				"SF",
				"NBA2K",
				31,
				203.2,
				99.79032140000001,
				"./player-portraits/nba-1626209.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						80,
						71,
						69,
						56,
						57,
						74,
						74,
						67
					],
					77,
					77,
					89,
					"nba-official-1626209-2026-09-23",
					0
				]
			],
			[
				"nba:1626220",
				"1626220",
				null,
				"Royce O'Neale",
				[],
				"CHA",
				"00",
				"SF",
				"PF",
				"NBA2K",
				33,
				198.12,
				102.51187562000001,
				"./player-portraits/nba-1626220.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": 6.7,
						"GP": 78,
						"MIN": 28.4,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .139 }
				},
				[
					[
						70,
						67,
						59,
						71,
						65,
						57,
						73,
						68
					],
					75,
					75,
					85,
					"nba-official-1626220-2026-09-23",
					0
				]
			],
			[
				"nba:1627732",
				"1627732",
				null,
				"Ben Simmons",
				[],
				"SAC",
				"25",
				"PG",
				"PF",
				"NBA2K",
				30,
				208.28,
				108.8621688,
				"./player-portraits/nba-1627732.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						53,
						81,
						80,
						70,
						70,
						67,
						79,
						64
					],
					74,
					74,
					72,
					"nba-official-1627732-2026-09-23",
					0
				]
			],
			[
				"nba:1627734",
				"1627734",
				null,
				"Domantas Sabonis",
				[],
				"SAC",
				"11",
				"C",
				null,
				"NBA2K",
				30,
				208.28,
				108.8621688,
				"./player-portraits/nba-1627734.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.6,
						"FG3A": 1.4,
						"GP": 19,
						"MIN": 29.7,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .223 }
				},
				[
					[
						83,
						85,
						70,
						49,
						60,
						90,
						68,
						76
					],
					85,
					85,
					68,
					"nba-official-1627734-2026-09-23",
					0
				]
			],
			[
				"nba:1627739",
				"1627739",
				null,
				"Kris Dunn",
				[],
				"LAC",
				"8",
				"SG",
				"PG",
				"NBA2K",
				32,
				190.5,
				92.98643585,
				"./player-portraits/nba-1627739.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.8,
						"FG3A": 2.6,
						"GP": 82,
						"MIN": 27.2,
						"STL": 1.6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .122 }
				},
				[
					[
						71,
						63,
						75,
						89,
						66,
						52,
						81,
						71
					],
					77,
					77,
					80,
					"nba-official-1627739-2026-09-23",
					0
				]
			],
			[
				"nba:1627741",
				"1627741",
				null,
				"Buddy Hield",
				[],
				"CHA",
				"8",
				"SG",
				"SF",
				"NBA2K",
				33,
				193.04,
				99.79032140000001,
				"./player-portraits/nba-1627741.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.4,
						"FG3A": 4.2,
						"GP": 51,
						"MIN": 16.1,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .192 }
				},
				[
					[
						72,
						63,
						69,
						61,
						49,
						51,
						71,
						55
					],
					75,
					75,
					83,
					"nba-official-1627741-2026-09-23",
					0
				]
			],
			[
				"nba:1627742",
				"1627742",
				null,
				"Brandon Ingram",
				[],
				"LAC",
				"3",
				"SF",
				"PF",
				"NBA2K",
				29,
				203.2,
				86.1825503,
				"./player-portraits/nba-1627742.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.7,
						"FG3A": 4.6,
						"GP": 77,
						"MIN": 33.8,
						"STL": .8,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .264 }
				},
				[
					[
						87,
						82,
						75,
						57,
						54,
						56,
						74,
						68
					],
					84,
					84,
					80,
					"nba-official-1627742-2026-09-23",
					0
				]
			],
			[
				"nba:1627747",
				"1627747",
				null,
				"Caris LeVert",
				[],
				"MIL",
				"8",
				"SF",
				"SG",
				"NBA2K",
				32,
				200.66,
				92.98643585,
				"./player-portraits/nba-1627747.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": 3,
						"GP": 60,
						"MIN": 19.2,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						77,
						69,
						78,
						68,
						59,
						43,
						76,
						70
					],
					78,
					78,
					75,
					"nba-official-1627747-2026-09-23",
					0
				]
			],
			[
				"nba:1627749",
				"1627749",
				null,
				"Dejounte Murray",
				[],
				"NOP",
				"5",
				"PG",
				"SG",
				"NBA2K",
				30,
				193.04,
				81.6466266,
				"./player-portraits/nba-1627749.png",
				"2026-27",
				{
					"base": {
						"FGA": 13,
						"FG3A": 4.4,
						"GP": 14,
						"MIN": 27.8,
						"STL": 1.6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .267 }
				},
				[
					[
						82,
						71,
						81,
						80,
						62,
						53,
						77,
						81
					],
					81,
					81,
					60,
					"nba-official-1627749-2026-09-23",
					0
				]
			],
			[
				"nba:1627750",
				"1627750",
				null,
				"Jamal Murray",
				[],
				"DEN",
				"27",
				"PG",
				"SG",
				"NBA2K",
				29,
				193.04,
				97.52235955,
				"./player-portraits/nba-1627750.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.1,
						"FG3A": 7.5,
						"GP": 75,
						"MIN": 35.4,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .269 }
				},
				[
					[
						92,
						71,
						83,
						67,
						55,
						50,
						79,
						82
					],
					90,
					90,
					85,
					"nba-official-1627750-2026-09-23",
					0
				]
			],
			[
				"nba:1627751",
				"1627751",
				null,
				"Jakob Poeltl",
				[],
				"TOR",
				"19",
				"C",
				null,
				"NBA2K",
				30,
				213.36,
				114.75886961,
				"./player-portraits/nba-1627751.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 0,
						"GP": 46,
						"MIN": 25,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .15 }
				},
				[
					[
						65,
						80,
						49,
						58,
						78,
						78,
						62,
						69
					],
					79,
					79,
					72,
					"nba-official-1627751-2026-09-23",
					0
				]
			],
			[
				"nba:1627752",
				"1627752",
				null,
				"Taurean Prince",
				[],
				"DET",
				"12",
				"SF",
				"SG",
				"NBA2K",
				32,
				198.12,
				98.88313666,
				"./player-portraits/nba-1627752.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.3,
						"FG3A": 5.4,
						"GP": 26,
						"MIN": 23.5,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .157 }
				},
				[
					[
						75,
						66,
						61,
						66,
						60,
						44,
						79,
						63
					],
					74,
					74,
					66,
					"nba-official-1627752-2026-09-23",
					0
				]
			],
			[
				"nba:1627759",
				"1627759",
				null,
				"Jaylen Brown",
				[],
				"PHI",
				"7",
				"SF",
				"PF",
				"NBA2K",
				29,
				198.12,
				101.15109851000001,
				"./player-portraits/nba-1627759.png",
				"2026-27",
				{
					"base": {
						"FGA": 21.7,
						"FG3A": 5.7,
						"GP": 71,
						"MIN": 34.4,
						"STL": 1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .351 }
				},
				[
					[
						87,
						86,
						79,
						81,
						75,
						60,
						85,
						85
					],
					92,
					92,
					83,
					"nba-official-1627759-2026-09-23",
					0
				]
			],
			[
				"nba:1627777",
				"1627777",
				null,
				"Georges Niang",
				[],
				"GSW",
				"32",
				"PF",
				"SF",
				"NBA2K",
				33,
				198.12,
				104.32624510000001,
				"./player-portraits/nba-1627777.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						69,
						60,
						50,
						55,
						53,
						68,
						54
					],
					71,
					71,
					62,
					"nba-official-1627777-2026-09-23",
					0
				]
			],
			[
				"nba:1627780",
				"1627780",
				null,
				"Gary Payton II",
				[],
				"GSW",
				"0",
				"SF",
				"PF",
				"NBA2K",
				33,
				187.96,
				88.45051215000001,
				"./player-portraits/nba-1627780.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 1.7,
						"GP": 73,
						"MIN": 15.6,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						62,
						67,
						68,
						86,
						73,
						46,
						79,
						60
					],
					74,
					74,
					70,
					"nba-official-1627780-2026-09-23",
					0
				]
			],
			[
				"nba:1627783",
				"1627783",
				null,
				"Pascal Siakam",
				[],
				"IND",
				"43",
				"PF",
				"C",
				"NBA2K",
				32,
				203.2,
				111.13013065000001,
				"./player-portraits/nba-1627783.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.6,
						"FG3A": 4.7,
						"GP": 62,
						"MIN": 33.2,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .292 }
				},
				[
					[
						81,
						89,
						74,
						73,
						69,
						59,
						79,
						84
					],
					88,
					88,
					84,
					"nba-official-1627783-2026-09-23",
					0
				]
			],
			[
				"nba:1627826",
				"1627826",
				null,
				"Ivica Zubac",
				[],
				"IND",
				"40",
				"C",
				null,
				"NBA2K",
				29,
				213.36,
				108.8621688,
				"./player-portraits/nba-1627826.png",
				"2026-27",
				{
					"base": {
						"FGA": 10,
						"FG3A": 0,
						"GP": 48,
						"MIN": 30.1,
						"STL": .4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .186 }
				},
				[
					[
						61,
						87,
						46,
						64,
						84,
						87,
						71,
						73
					],
					84,
					84,
					76,
					"nba-official-1627826-2026-09-23",
					0
				]
			],
			[
				"nba:1627827",
				"1627827",
				null,
				"Dorian Finney-Smith",
				[],
				"ATL",
				"2",
				"SF",
				"PF",
				"NBA2K",
				33,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1627827.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.6,
						"FG3A": 2.7,
						"GP": 37,
						"MIN": 16.8,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .104 }
				},
				[
					[
						65,
						69,
						56,
						71,
						65,
						53,
						76,
						65
					],
					73,
					73,
					70,
					"nba-official-1627827-2026-09-23",
					0
				]
			],
			[
				"nba:1627832",
				"1627832",
				null,
				"Fred VanVleet",
				[],
				"HOU",
				"5",
				"PG",
				null,
				"NBA2K",
				32,
				182.88,
				89.35769689,
				"./player-portraits/nba-1627832.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						84,
						55,
						83,
						74,
						51,
						43,
						80,
						79
					],
					81,
					81,
					56,
					"nba-official-1627832-2026-09-23",
					0
				]
			],
			[
				"nba:1627884",
				"1627884",
				null,
				"Derrick Jones Jr.",
				[],
				"LAC",
				"5",
				"SF",
				"PF",
				"NBA2K",
				29,
				198.12,
				95.2543977,
				"./player-portraits/nba-1627884.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 3.1,
						"GP": 50,
						"MIN": 27,
						"STL": .9,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .144 }
				},
				[
					[
						76,
						75,
						58,
						75,
						74,
						57,
						81,
						67
					],
					79,
					79,
					71,
					"nba-official-1627884-2026-09-23",
					0
				]
			],
			[
				"nba:1627936",
				"1627936",
				null,
				"Alex Caruso",
				[],
				"OKC",
				"9",
				"SF",
				"PF",
				"NBA2K",
				32,
				195.58,
				84.36818082,
				"./player-portraits/nba-1627936.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 3.2,
						"GP": 56,
						"MIN": 18.2,
						"STL": 1.3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .152 }
				},
				[
					[
						77,
						62,
						76,
						91,
						68,
						59,
						82,
						76
					],
					81,
					81,
					69,
					"nba-official-1627936-2026-09-23",
					0
				]
			],
			[
				"nba:1628368",
				"1628368",
				null,
				"De'Aaron Fox",
				[],
				"SAS",
				"4",
				"PG",
				"SG",
				"NBA2K",
				28,
				190.5,
				83.91458845000001,
				"./player-portraits/nba-1628368.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.5,
						"FG3A": 5.5,
						"GP": 72,
						"MIN": 31,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .242 }
				},
				[
					[
						83,
						69,
						86,
						79,
						54,
						52,
						85,
						80
					],
					84,
					84,
					83,
					"nba-official-1628368-2026-09-23",
					0
				]
			],
			[
				"nba:1628369",
				"1628369",
				null,
				"Jayson Tatum",
				[],
				"BOS",
				"0",
				"PF",
				"SF",
				"NBA2K",
				28,
				203.2,
				95.2543977,
				"./player-portraits/nba-1628369.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.9,
						"FG3A": 8.9,
						"GP": 16,
						"MIN": 32.6,
						"STL": 1.4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .29 }
				},
				[
					[
						90,
						85,
						82,
						81,
						78,
						67,
						86,
						88
					],
					95,
					95,
					68,
					"nba-official-1628369-2026-09-23",
					0
				]
			],
			[
				"nba:1628370",
				"1628370",
				null,
				"Malik Monk",
				[],
				"SAC",
				"0",
				"SG",
				"PG",
				"NBA2K",
				28,
				190.5,
				90.718474,
				"./player-portraits/nba-1628370.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.2,
						"FG3A": 5.1,
						"GP": 62,
						"MIN": 22,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .234 }
				},
				[
					[
						80,
						65,
						77,
						53,
						45,
						40,
						76,
						65
					],
					78,
					78,
					81,
					"nba-official-1628370-2026-09-23",
					0
				]
			],
			[
				"nba:1628371",
				"1628371",
				null,
				"Jonathan Isaac",
				[],
				"ORL",
				"1",
				"PF",
				"C",
				"NBA2K",
				28,
				208.28,
				104.32624510000001,
				"./player-portraits/nba-1628371.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.1,
						"FG3A": .7,
						"GP": 52,
						"MIN": 10,
						"STL": .4,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .119 }
				},
				[
					[
						52,
						64,
						52,
						81,
						83,
						72,
						73,
						58
					],
					72,
					72,
					68,
					"nba-official-1628371-2026-09-23",
					0
				]
			],
			[
				"nba:1628374",
				"1628374",
				null,
				"Lauri Markkanen",
				[],
				"UTA",
				"23",
				"PF",
				"SF",
				"NBA2K",
				29,
				215.9,
				108.8621688,
				"./player-portraits/nba-1628374.png",
				"2026-27",
				{
					"base": {
						"FGA": 19.2,
						"FG3A": 7.7,
						"GP": 42,
						"MIN": 34.3,
						"STL": 1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .269 }
				},
				[
					[
						81,
						84,
						61,
						59,
						64,
						65,
						71,
						72
					],
					84,
					84,
					73,
					"nba-official-1628374-2026-09-23",
					0
				]
			],
			[
				"nba:1628378",
				"1628378",
				null,
				"Donovan Mitchell",
				[],
				"CLE",
				"45",
				"SG",
				"PG",
				"NBA2K",
				30,
				187.96,
				97.52235955,
				"./player-portraits/nba-1628378.png",
				"2026-27",
				{
					"base": {
						"FGA": 20,
						"FG3A": 8.8,
						"GP": 70,
						"MIN": 33.5,
						"STL": 1.5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .311 }
				},
				[
					[
						88,
						78,
						84,
						73,
						66,
						50,
						89,
						79
					],
					92,
					92,
					85,
					"nba-official-1628378-2026-09-23",
					0
				]
			],
			[
				"nba:1628379",
				"1628379",
				null,
				"Luke Kennard",
				[],
				"PHX",
				"10",
				"SG",
				"SF",
				"NBA2K",
				30,
				195.58,
				93.44002822,
				"./player-portraits/nba-1628379.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 3.1,
						"GP": 78,
						"MIN": 21.5,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						86,
						59,
						71,
						45,
						37,
						44,
						67,
						62
					],
					76,
					76,
					79,
					"nba-official-1628379-2026-09-23",
					0
				]
			],
			[
				"nba:1628380",
				"1628380",
				null,
				"Zach Collins",
				[],
				"CHI",
				"12",
				"C",
				null,
				"NBA2K",
				28,
				205.74,
				108.8621688,
				"./player-portraits/nba-1628380.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.4,
						"FG3A": 2.1,
						"GP": 10,
						"MIN": 18.4,
						"STL": .2,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						74,
						77,
						36,
						47,
						63,
						77,
						71,
						53
					],
					75,
					75,
					60,
					"nba-official-1628380-2026-09-23",
					0
				]
			],
			[
				"nba:1628381",
				"1628381",
				null,
				"John Collins",
				[],
				"DET",
				"20",
				"PF",
				"C",
				"NBA2K",
				29,
				205.74,
				102.51187562000001,
				"./player-portraits/nba-1628381.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.6,
						"FG3A": 3.2,
						"GP": 69,
						"MIN": 27.1,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .188 }
				},
				[
					[
						73,
						87,
						53,
						47,
						69,
						66,
						78,
						56
					],
					79,
					79,
					80,
					"nba-official-1628381-2026-09-23",
					0
				]
			],
			[
				"nba:1628384",
				"1628384",
				null,
				"OG Anunoby",
				[],
				"NYK",
				"8",
				"SF",
				"PF",
				"NBA2K",
				29,
				200.66,
				108.8621688,
				"./player-portraits/nba-1628384.png",
				"2026-27",
				{
					"base": {
						"FGA": 12,
						"FG3A": 6.1,
						"GP": 67,
						"MIN": 33.2,
						"STL": 1.6,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .194 }
				},
				[
					[
						81,
						66,
						59,
						84,
						83,
						54,
						85,
						83
					],
					87,
					87,
					81,
					"nba-official-1628384-2026-09-23",
					0
				]
			],
			[
				"nba:1628386",
				"1628386",
				null,
				"Jarrett Allen",
				[],
				"CLE",
				"31",
				"C",
				null,
				"NBA2K",
				28,
				205.74,
				110.22294591,
				"./player-portraits/nba-1628386.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.4,
						"FG3A": .2,
						"GP": 56,
						"MIN": 27.1,
						"STL": 1,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						78,
						85,
						35,
						68,
						86,
						82,
						81,
						75
					],
					85,
					85,
					80,
					"nba-official-1628386-2026-09-23",
					0
				]
			],
			[
				"nba:1628389",
				"1628389",
				null,
				"Bam Adebayo",
				[],
				"MIA",
				"13",
				"C",
				"PF",
				"NBA2K",
				29,
				205.74,
				115.66605435000001,
				"./player-portraits/nba-1628389.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.7,
						"FG3A": 5.5,
						"GP": 73,
						"MIN": 32.4,
						"STL": 1.2,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .248 }
				},
				[
					[
						80,
						84,
						69,
						89,
						86,
						75,
						85,
						84
					],
					88,
					88,
					86,
					"nba-official-1628389-2026-09-23",
					0
				]
			],
			[
				"nba:1628392",
				"1628392",
				null,
				"Isaiah Hartenstein",
				[],
				"OKC",
				"55",
				"C",
				null,
				"NBA2K",
				28,
				213.36,
				113.3980925,
				"./player-portraits/nba-1628392.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.3,
						"FG3A": .1,
						"GP": 47,
						"MIN": 24.2,
						"STL": 1,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						71,
						81,
						55,
						57,
						75,
						91,
						75,
						72
					],
					83,
					83,
					72,
					"nba-official-1628392-2026-09-23",
					0
				]
			],
			[
				"nba:1628398",
				"1628398",
				null,
				"Kyle Kuzma",
				[],
				"MIL",
				"18",
				"PF",
				"SF",
				"NBA2K",
				31,
				203.2,
				100.24391377,
				"./player-portraits/nba-1628398.png",
				"2026-27",
				{
					"base": {
						"FGA": 10,
						"FG3A": 3.5,
						"GP": 69,
						"MIN": 26.2,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .212 }
				},
				[
					[
						75,
						75,
						70,
						69,
						65,
						58,
						79,
						71
					],
					77,
					77,
					81,
					"nba-official-1628398-2026-09-23",
					0
				]
			],
			[
				"nba:1628401",
				"1628401",
				null,
				"Derrick White",
				[],
				"BOS",
				"9",
				"PG",
				"SG",
				"NBA2K",
				32,
				193.04,
				86.1825503,
				"./player-portraits/nba-1628401.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.4,
						"FG3A": 8.3,
						"GP": 77,
						"MIN": 34.1,
						"STL": 1.1,
						"BLK": 1.3
					},
					"advanced": { "USG_PCT": .216 }
				},
				[
					[
						81,
						62,
						84,
						87,
						70,
						43,
						81,
						83
					],
					83,
					83,
					84,
					"nba-official-1628401-2026-09-23",
					0
				]
			],
			[
				"nba:1628404",
				"1628404",
				null,
				"Josh Hart",
				[],
				"NYK",
				"3",
				"PF",
				"SF",
				"NBA2K",
				31,
				195.58,
				97.52235955,
				"./player-portraits/nba-1628404.png",
				"2026-27",
				{
					"base": {
						"FGA": 9,
						"FG3A": 3.7,
						"GP": 66,
						"MIN": 30.2,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .163 }
				},
				[
					[
						70,
						65,
						74,
						84,
						72,
						65,
						85,
						70
					],
					80,
					80,
					83,
					"nba-official-1628404-2026-09-23",
					0
				]
			],
			[
				"nba:1628415",
				"1628415",
				null,
				"Dillon Brooks",
				[],
				"PHX",
				"3",
				"SF",
				"PF",
				"NBA2K",
				30,
				200.66,
				102.05828325,
				"./player-portraits/nba-1628415.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.1,
						"FG3A": 6.6,
						"GP": 56,
						"MIN": 30.4,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .279 }
				},
				[
					[
						82,
						73,
						60,
						78,
						69,
						48,
						82,
						76
					],
					81,
					81,
					78,
					"nba-official-1628415-2026-09-23",
					0
				]
			],
			[
				"nba:1628418",
				"1628418",
				null,
				"Thomas Bryant",
				[],
				"CLE",
				"3",
				"C",
				null,
				"NBA2K",
				29,
				205.74,
				112.49090776,
				"./player-portraits/nba-1628418.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.2,
						"GP": 60,
						"MIN": 12.2,
						"STL": .3,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .182 }
				},
				[
					[
						77,
						76,
						46,
						46,
						64,
						70,
						71,
						57
					],
					75,
					75,
					77,
					"nba-official-1628418-2026-09-23",
					0
				]
			],
			[
				"nba:1628436",
				"1628436",
				null,
				"Luke Kornet",
				[],
				"SAS",
				"7",
				"C",
				null,
				"NBA2K",
				31,
				215.9,
				113.3980925,
				"./player-portraits/nba-1628436.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 0,
						"GP": 68,
						"MIN": 21,
						"STL": .5,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .1 }
				},
				[
					[
						73,
						73,
						46,
						44,
						75,
						74,
						61,
						70
					],
					76,
					76,
					75,
					"nba-official-1628436-2026-09-23",
					2
				]
			],
			[
				"nba:1628960",
				"1628960",
				null,
				"Grayson Allen",
				[],
				"CHA",
				"8",
				"SG",
				"SF",
				"NBA2K",
				30,
				190.5,
				89.81128926000001,
				"./player-portraits/nba-1628960.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.1,
						"FG3A": 8.9,
						"GP": 51,
						"MIN": 28.8,
						"STL": 1.4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .231 }
				},
				[
					[
						86,
						60,
						73,
						63,
						48,
						46,
						76,
						72
					],
					80,
					80,
					73,
					"nba-official-1628960-2026-09-23",
					0
				]
			],
			[
				"nba:1628963",
				"1628963",
				null,
				"Marvin Bagley III",
				[],
				"DEN",
				"35",
				"C",
				null,
				"NBA2K",
				27,
				208.28,
				106.59420695,
				"./player-portraits/nba-1628963.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.9,
						"FG3A": .9,
						"GP": 60,
						"MIN": 20,
						"STL": .5,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .18 }
				},
				[
					[
						75,
						79,
						55,
						48,
						65,
						76,
						79,
						60
					],
					76,
					76,
					73,
					"nba-official-1628963-2026-09-23",
					2
				]
			],
			[
				"nba:1628964",
				"1628964",
				null,
				"Mo Bamba",
				[],
				"UTA",
				"11",
				"C",
				null,
				"NBA2K",
				28,
				213.36,
				104.77983747,
				"./player-portraits/nba-1628964.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.8,
						"FG3A": 0,
						"GP": 4,
						"MIN": 11,
						"STL": 0,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .123 }
				},
				[
					[
						69,
						71,
						41,
						53,
						78,
						82,
						67,
						62
					],
					75,
					75,
					77,
					"nba-official-1628964-2026-09-23",
					0
				]
			],
			[
				"nba:1628969",
				"1628969",
				null,
				"Mikal Bridges",
				[],
				"NYK",
				"25",
				"SG",
				"SF",
				"NBA2K",
				30,
				198.12,
				94.80080533,
				"./player-portraits/nba-1628969.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.7,
						"FG3A": 5.1,
						"GP": 82,
						"MIN": 32.8,
						"STL": 1.3,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .17 }
				},
				[
					[
						70,
						68,
						76,
						82,
						71,
						49,
						84,
						73
					],
					78,
					78,
					91,
					"nba-official-1628969-2026-09-23",
					0
				]
			],
			[
				"nba:1628970",
				"1628970",
				null,
				"Miles Bridges",
				[],
				"PHX",
				"0",
				"PF",
				null,
				"NBA2K",
				28,
				200.66,
				102.05828325,
				"./player-portraits/nba-1628970.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.5,
						"FG3A": 5.8,
						"GP": 77,
						"MIN": 31,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .221 }
				},
				[
					[
						76,
						84,
						71,
						57,
						62,
						70,
						82,
						69
					],
					81,
					81,
					88,
					"nba-official-1628970-2026-09-23",
					0
				]
			],
			[
				"nba:1628971",
				"1628971",
				null,
				"Bruce Brown",
				[],
				"NYK",
				"11",
				"SF",
				"PG",
				"NBA2K",
				30,
				193.04,
				91.62565874,
				"./player-portraits/nba-1628971.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.4,
						"FG3A": 1.8,
						"GP": 82,
						"MIN": 24.4,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						65,
						57,
						75,
						72,
						62,
						53,
						80,
						74
					],
					75,
					75,
					84,
					"nba-official-1628971-2026-09-23",
					2
				]
			],
			[
				"nba:1628973",
				"1628973",
				null,
				"Jalen Brunson",
				[],
				"NYK",
				"11",
				"PG",
				null,
				"NBA2K",
				30,
				187.96,
				86.1825503,
				"./player-portraits/nba-1628973.png",
				"2026-27",
				{
					"base": {
						"FGA": 19.9,
						"FG3A": 7.1,
						"GP": 74,
						"MIN": 35,
						"STL": .8,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .296 }
				},
				[
					[
						92,
						72,
						92,
						66,
						59,
						39,
						83,
						86
					],
					95,
					95,
					87,
					"nba-official-1628973-2026-09-23",
					0
				]
			],
			[
				"nba:1628975",
				"1628975",
				null,
				"Jevon Carter",
				[],
				"ORL",
				"2",
				"PG",
				null,
				"NBA2K",
				31,
				182.88,
				86.1825503,
				"./player-portraits/nba-1628975.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.8,
						"FG3A": 4.1,
						"GP": 53,
						"MIN": 16.4,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .166 }
				},
				[
					[
						77,
						49,
						74,
						74,
						51,
						39,
						76,
						70
					],
					73,
					73,
					80,
					"nba-official-1628975-2026-09-23",
					0
				]
			],
			[
				"nba:1628976",
				"1628976",
				null,
				"Wendell Carter Jr.",
				[],
				"ORL",
				"34",
				"C",
				"PF",
				"NBA2K",
				27,
				208.28,
				122.4699399,
				"./player-portraits/nba-1628976.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.2,
						"FG3A": 2.9,
						"GP": 78,
						"MIN": 29.3,
						"STL": .8,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .156 }
				},
				[
					[
						81,
						81,
						52,
						56,
						74,
						76,
						73,
						72
					],
					81,
					81,
					83,
					"nba-official-1628976-2026-09-23",
					0
				]
			],
			[
				"nba:1628978",
				"1628978",
				null,
				"Donte DiVincenzo",
				[],
				"MIN",
				"0",
				"PG",
				"SG",
				"NBA2K",
				29,
				193.04,
				92.07925111,
				"./player-portraits/nba-1628978.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.2,
						"FG3A": 7.9,
						"GP": 82,
						"MIN": 30.4,
						"STL": 1.3,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .164 }
				},
				[
					[
						83,
						63,
						77,
						78,
						64,
						49,
						84,
						81
					],
					78,
					78,
					83,
					"nba-official-1628978-2026-09-23",
					0
				]
			],
			[
				"nba:1628983",
				"1628983",
				null,
				"Shai Gilgeous-Alexander",
				[],
				"OKC",
				"2",
				"PG",
				"SG",
				"NBA2K",
				28,
				198.12,
				88.45051215000001,
				"./player-portraits/nba-1628983.png",
				"2026-27",
				{
					"base": {
						"FGA": 19.4,
						"FG3A": 4.4,
						"GP": 68,
						"MIN": 33.2,
						"STL": 1.4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .323 }
				},
				[
					[
						91,
						84,
						93,
						84,
						74,
						46,
						86,
						90
					],
					97,
					97,
					84,
					"nba-official-1628983-2026-09-23",
					0
				]
			],
			[
				"nba:1628989",
				"1628989",
				null,
				"Kevin Huerter",
				[],
				"DET",
				"27",
				"SF",
				"SG",
				"NBA2K",
				28,
				198.12,
				86.1825503,
				"./player-portraits/nba-1628989.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.6,
						"FG3A": 4.7,
						"GP": 69,
						"MIN": 22.5,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .184 }
				},
				[
					[
						77,
						65,
						73,
						58,
						57,
						42,
						75,
						66
					],
					78,
					78,
					83,
					"nba-official-1628989-2026-09-23",
					0
				]
			],
			[
				"nba:1628991",
				"1628991",
				null,
				"Jaren Jackson Jr.",
				[],
				"UTA",
				"20",
				"C",
				"PF",
				"NBA2K",
				27,
				208.28,
				109.76935354000001,
				"./player-portraits/nba-1628991.png",
				"2026-27",
				{
					"base": {
						"FGA": 15,
						"FG3A": 4.9,
						"GP": 48,
						"MIN": 30.3,
						"STL": 1.1,
						"BLK": 1.4
					},
					"advanced": { "USG_PCT": .253 }
				},
				[
					[
						75,
						85,
						47,
						75,
						90,
						58,
						78,
						77
					],
					86,
					86,
					76,
					"nba-official-1628991-2026-09-23",
					0
				]
			],
			[
				"nba:1628997",
				"1628997",
				null,
				"Caleb Martin",
				[],
				"DAL",
				"16",
				"SG",
				"SF",
				"NBA2K",
				30,
				195.58,
				92.98643585,
				"./player-portraits/nba-1628997.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1,
						"GP": 58,
						"MIN": 14.8,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .122 }
				},
				[
					[
						71,
						63,
						63,
						69,
						58,
						51,
						74,
						72
					],
					74,
					74,
					73,
					"nba-official-1628997-2026-09-23",
					0
				]
			],
			[
				"nba:1629001",
				"1629001",
				null,
				"De'Anthony Melton",
				[],
				"GSW",
				"8",
				"SG",
				"PG",
				"NBA2K",
				28,
				187.96,
				90.718474,
				"./player-portraits/nba-1629001.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.8,
						"FG3A": 5,
						"GP": 49,
						"MIN": 23,
						"STL": 1.6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .244 }
				},
				[
					[
						78,
						62,
						73,
						82,
						61,
						58,
						76,
						77
					],
					77,
					77,
					69,
					"nba-official-1629001-2026-09-23",
					0
				]
			],
			[
				"nba:1629004",
				"1629004",
				null,
				"Svi Mykhailiuk",
				[],
				"UTA",
				"10",
				"SG",
				"SF",
				"NBA2K",
				29,
				200.66,
				92.98643585,
				"./player-portraits/nba-1629004.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 4.8,
						"GP": 50,
						"MIN": 23.1,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .143 }
				},
				[
					[
						80,
						61,
						63,
						49,
						38,
						43,
						73,
						58
					],
					72,
					72,
					80,
					"nba-official-1629004-2026-09-23",
					0
				]
			],
			[
				"nba:1629006",
				"1629006",
				null,
				"Josh Okogie",
				[],
				"UTA",
				"20",
				"SG",
				"SF",
				"NBA2K",
				28,
				193.04,
				96.61517481,
				"./player-portraits/nba-1629006.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 2.1,
						"GP": 78,
						"MIN": 17.4,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .112 }
				},
				[
					[
						70,
						61,
						66,
						72,
						59,
						57,
						83,
						68
					],
					74,
					74,
					80,
					"nba-official-1629006-2026-09-23",
					0
				]
			],
			[
				"nba:1629008",
				"1629008",
				null,
				"Michael Porter Jr.",
				[],
				"BKN",
				"17",
				"SF",
				"PF",
				"NBA2K",
				28,
				208.28,
				98.88313666,
				"./player-portraits/nba-1629008.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.4,
						"FG3A": 9.3,
						"GP": 52,
						"MIN": 32.5,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .292 }
				},
				[
					[
						83,
						78,
						65,
						58,
						58,
						68,
						81,
						64
					],
					84,
					84,
					78,
					"nba-official-1629008-2026-09-23",
					0
				]
			],
			[
				"nba:1629011",
				"1629011",
				null,
				"Mitchell Robinson",
				[],
				"BOS",
				"4",
				"C",
				null,
				"NBA2K",
				28,
				213.36,
				108.8621688,
				"./player-portraits/nba-1629011.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.4,
						"FG3A": 0,
						"GP": 60,
						"MIN": 19.6,
						"STL": .9,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .102 }
				},
				[
					[
						52,
						71,
						47,
						63,
						85,
						79,
						73,
						66
					],
					79,
					79,
					72,
					"nba-official-1629011-2026-09-23",
					0
				]
			],
			[
				"nba:1629012",
				"1629012",
				null,
				"Collin Sexton",
				[],
				"LAL",
				"10",
				"PG",
				"SG",
				"NBA2K",
				27,
				190.5,
				86.1825503,
				"./player-portraits/nba-1629012.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.9,
						"FG3A": 4.1,
						"GP": 68,
						"MIN": 23.7,
						"STL": 1.1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .248 }
				},
				[
					[
						79,
						62,
						79,
						58,
						51,
						42,
						81,
						66
					],
					78,
					78,
					81,
					"nba-official-1629012-2026-09-23",
					0
				]
			],
			[
				"nba:1629013",
				"1629013",
				null,
				"Landry Shamet",
				[],
				"NYK",
				"44",
				"SF",
				"SG",
				"NBA2K",
				29,
				195.58,
				86.1825503,
				"./player-portraits/nba-1629013.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.1,
						"FG3A": 5.2,
						"GP": 51,
						"MIN": 23,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .151 }
				},
				[
					[
						80,
						58,
						74,
						49,
						40,
						37,
						77,
						65
					],
					78,
					78,
					71,
					"nba-official-1629013-2026-09-23",
					0
				]
			],
			[
				"nba:1629014",
				"1629014",
				null,
				"Anfernee Simons",
				[],
				"PHI",
				"22",
				"SG",
				"PG",
				"NBA2K",
				27,
				190.5,
				90.718474,
				"./player-portraits/nba-1629014.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.8,
						"FG3A": 6.9,
						"GP": 55,
						"MIN": 24.9,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .227 }
				},
				[
					[
						82,
						74,
						73,
						50,
						45,
						42,
						82,
						63
					],
					79,
					79,
					77,
					"nba-official-1629014-2026-09-23",
					0
				]
			],
			[
				"nba:1629018",
				"1629018",
				null,
				"Gary Trent Jr.",
				[],
				"MIL",
				"5",
				"SG",
				"SF",
				"NBA2K",
				27,
				195.58,
				92.53284348000001,
				"./player-portraits/nba-1629018.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.3,
						"FG3A": 5.3,
						"GP": 65,
						"MIN": 21.2,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						79,
						65,
						68,
						53,
						46,
						34,
						77,
						60
					],
					74,
					74,
					83,
					"nba-official-1629018-2026-09-23",
					0
				]
			],
			[
				"nba:1629020",
				"1629020",
				null,
				"Jarred Vanderbilt",
				[],
				"LAL",
				"2",
				"C",
				"PF",
				"NBA2K",
				27,
				203.2,
				97.06876718000001,
				"./player-portraits/nba-1629020.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.7,
						"FG3A": 1.5,
						"GP": 65,
						"MIN": 17.3,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .119 }
				},
				[
					[
						62,
						60,
						54,
						73,
						70,
						83,
						80,
						58
					],
					75,
					75,
					78,
					"nba-official-1629020-2026-09-23",
					0
				]
			],
			[
				"nba:1629021",
				"1629021",
				null,
				"Moritz Wagner",
				[],
				"BKN",
				"21",
				"C",
				"PF",
				"NBA2K",
				29,
				210.82,
				111.13013065000001,
				"./player-portraits/nba-1629021.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 1.9,
						"GP": 36,
						"MIN": 11.8,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .237 }
				},
				[
					[
						82,
						75,
						51,
						44,
						53,
						63,
						76,
						59
					],
					76,
					76,
					66,
					"nba-official-1629021-2026-09-23",
					0
				]
			],
			[
				"nba:1629022",
				"1629022",
				null,
				"Lonnie Walker IV",
				[],
				"DEN",
				"16",
				"SG",
				"SF",
				"NBA2K",
				27,
				193.04,
				92.53284348000001,
				"./player-portraits/nba-1629022.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						66,
						72,
						58,
						54,
						54,
						80,
						57
					],
					72,
					72,
					82,
					"nba-official-1629022-2026-09-23",
					2
				]
			],
			[
				"nba:1629023",
				"1629023",
				null,
				"P.J. Washington",
				[],
				"DAL",
				"25",
				"PF",
				"SF",
				"NBA2K",
				28,
				200.66,
				104.32624510000001,
				"./player-portraits/nba-1629023.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.8,
						"FG3A": 4.2,
						"GP": 56,
						"MIN": 31,
						"STL": 1,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .194 }
				},
				[
					[
						73,
						73,
						57,
						71,
						75,
						65,
						77,
						71
					],
					80,
					80,
					80,
					"nba-official-1629023-2026-09-23",
					0
				]
			],
			[
				"nba:1629026",
				"1629026",
				null,
				"Kenrich Williams",
				[],
				"OKC",
				"34",
				"PF",
				"C",
				"NBA2K",
				31,
				200.66,
				95.2543977,
				"./player-portraits/nba-1629026.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.3,
						"FG3A": 2.3,
						"GP": 56,
						"MIN": 15.3,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						80,
						68,
						63,
						67,
						64,
						57,
						74,
						72
					],
					76,
					76,
					74,
					"nba-official-1629026-2026-09-23",
					0
				]
			],
			[
				"nba:1629027",
				"1629027",
				null,
				"Trae Young",
				[],
				"WAS",
				"3",
				"PG",
				null,
				"NBA2K",
				28,
				187.96,
				74.38914868,
				"./player-portraits/nba-1629027.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.8,
						"FG3A": 5.3,
						"GP": 15,
						"MIN": 25.6,
						"STL": .9,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .262 }
				},
				[
					[
						84,
						60,
						92,
						53,
						38,
						39,
						78,
						70
					],
					87,
					87,
					64,
					"nba-official-1629027-2026-09-23",
					0
				]
			],
			[
				"nba:1629028",
				"1629028",
				null,
				"Deandre Ayton",
				[],
				"WAS",
				"5",
				"C",
				null,
				"NBA2K",
				28,
				213.36,
				114.30527724000001,
				"./player-portraits/nba-1629028.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.3,
						"FG3A": 0,
						"GP": 72,
						"MIN": 27.2,
						"STL": .6,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .164 }
				},
				[
					[
						68,
						84,
						56,
						54,
						73,
						78,
						72,
						64
					],
					78,
					78,
					81,
					"nba-official-1629028-2026-09-23",
					0
				]
			],
			[
				"nba:1629029",
				"1629029",
				null,
				"Luka Dončić",
				[],
				"LAL",
				"77",
				"PG",
				"SG",
				"NBA2K",
				27,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-1629029.png",
				"2026-27",
				{
					"base": {
						"FGA": 22.8,
						"FG3A": 10.8,
						"GP": 64,
						"MIN": 35.8,
						"STL": 1.6,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .368 }
				},
				[
					[
						95,
						87,
						93,
						61,
						59,
						64,
						83,
						78
					],
					97,
					97,
					84,
					"nba-official-1629029-2026-09-23",
					0
				]
			],
			[
				"nba:1629048",
				"1629048",
				null,
				"Goga Bitadze",
				[],
				"ORL",
				"35",
				"C",
				null,
				"NBA2K",
				27,
				210.82,
				113.3980925,
				"./player-portraits/nba-1629048.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.5,
						"FG3A": .2,
						"GP": 64,
						"MIN": 15.2,
						"STL": .6,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .128 }
				},
				[
					[
						67,
						72,
						57,
						45,
						80,
						84,
						64,
						63
					],
					75,
					75,
					79,
					"nba-official-1629048-2026-09-23",
					0
				]
			],
			[
				"nba:1629057",
				"1629057",
				null,
				"Robert Williams III",
				[],
				"POR",
				"35",
				"C",
				"PF",
				"NBA2K",
				28,
				205.74,
				112.94450013000001,
				"./player-portraits/nba-1629057.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.2,
						"FG3A": .4,
						"GP": 59,
						"MIN": 17.1,
						"STL": .6,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .129 }
				},
				[
					[
						64,
						77,
						50,
						80,
						86,
						90,
						76,
						63
					],
					79,
					79,
					66,
					"nba-official-1629057-2026-09-23",
					0
				]
			],
			[
				"nba:1629060",
				"1629060",
				null,
				"Rui Hachimura",
				[],
				"LAC",
				"28",
				"PF",
				"SF",
				"NBA2K",
				28,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-1629060.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.8,
						"FG3A": 3.9,
						"GP": 68,
						"MIN": 28.3,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .149 }
				},
				[
					[
						75,
						77,
						57,
						50,
						52,
						64,
						79,
						56
					],
					77,
					77,
					79,
					"nba-official-1629060-2026-09-23",
					0
				]
			],
			[
				"nba:1629111",
				"1629111",
				null,
				"Jock Landale",
				[],
				"ATL",
				"31",
				"C",
				null,
				"NBA2K",
				30,
				210.82,
				115.66605435000001,
				"./player-portraits/nba-1629111.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.1,
						"FG3A": 2.8,
						"GP": 68,
						"MIN": 22.1,
						"STL": .5,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						75,
						80,
						52,
						49,
						65,
						81,
						67,
						59
					],
					76,
					76,
					76,
					"nba-official-1629111-2026-09-23",
					0
				]
			],
			[
				"nba:1629130",
				"1629130",
				null,
				"Duncan Robinson",
				[],
				"DET",
				"55",
				"SG",
				"SF",
				"NBA2K",
				32,
				200.66,
				97.52235955,
				"./player-portraits/nba-1629130.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.1,
						"FG3A": 7,
						"GP": 77,
						"MIN": 27.4,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .152 }
				},
				[
					[
						89,
						64,
						63,
						65,
						49,
						35,
						65,
						72
					],
					81,
					81,
					81,
					"nba-official-1629130-2026-09-23",
					0
				]
			],
			[
				"nba:1629162",
				"1629162",
				null,
				"Jordan McLaughlin",
				[],
				"SAS",
				"0",
				"PG",
				null,
				"NBA2K",
				30,
				180.34,
				83.91458845000001,
				"./player-portraits/nba-1629162.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": .9,
						"GP": 44,
						"MIN": 6.4,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .143 }
				},
				[
					[
						74,
						55,
						78,
						72,
						37,
						55,
						71,
						68
					],
					71,
					71,
					74,
					"nba-official-1629162-2026-09-23",
					0
				]
			],
			[
				"nba:1629234",
				"1629234",
				null,
				"Drew Eubanks",
				[],
				"NYK",
				"19",
				"C",
				null,
				"NBA2K",
				29,
				208.28,
				111.13013065000001,
				"./player-portraits/nba-1629234.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.7,
						"FG3A": .2,
						"GP": 42,
						"MIN": 13.1,
						"STL": .4,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .161 }
				},
				[
					[
						73,
						78,
						41,
						48,
						71,
						72,
						71,
						59
					],
					73,
					73,
					75,
					"nba-official-1629234-2026-09-23",
					2
				]
			],
			[
				"nba:1629312",
				"1629312",
				null,
				"Haywood Highsmith",
				[],
				"PHX",
				"7",
				"SF",
				"PF",
				"NBA2K",
				29,
				195.58,
				99.79032140000001,
				"./player-portraits/nba-1629312.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 2,
						"GP": 7,
						"MIN": 13,
						"STL": .6,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .121 }
				},
				[
					[
						71,
						62,
						57,
						73,
						67,
						50,
						71,
						63
					],
					71,
					71,
					60,
					"nba-official-1629312-2026-09-23",
					2
				]
			],
			[
				"nba:1629605",
				"1629605",
				null,
				"Tacko Fall",
				[],
				"PHI",
				"99",
				"C",
				null,
				"NBA2K",
				30,
				228.6,
				141.06722707,
				"./player-portraits/nba-1629605.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						48,
						64,
						40,
						37,
						74,
						82,
						45,
						63
					],
					71,
					71,
					80,
					"nba-official-1629605-2026-09-23",
					3
				]
			],
			[
				"nba:1629611",
				"1629611",
				null,
				"Terance Mann",
				[],
				"BKN",
				"14",
				"SF",
				"SG",
				"NBA2K",
				29,
				198.12,
				97.52235955,
				"./player-portraits/nba-1629611.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.8,
						"FG3A": 2.4,
						"GP": 63,
						"MIN": 24.3,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .133 }
				},
				[
					[
						74,
						68,
						77,
						57,
						53,
						39,
						74,
						63
					],
					75,
					75,
					81,
					"nba-official-1629611-2026-09-23",
					0
				]
			],
			[
				"nba:1629614",
				"1629614",
				null,
				"Andrew Nembhard",
				[],
				"IND",
				"2",
				"SG",
				"PG",
				"NBA2K",
				26,
				193.04,
				86.63614267,
				"./player-portraits/nba-1629614.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.2,
						"FG3A": 5.2,
						"GP": 57,
						"MIN": 31.3,
						"STL": .9,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .233 }
				},
				[
					[
						83,
						65,
						76,
						75,
						63,
						37,
						73,
						81
					],
					82,
					82,
					87,
					"nba-official-1629614-2026-09-23",
					0
				]
			],
			[
				"nba:1629618",
				"1629618",
				null,
				"Jalen Pickett",
				[],
				"LAC",
				"24",
				"PG",
				"SG",
				"NBA2K",
				26,
				187.96,
				91.62565874,
				"./player-portraits/nba-1629618.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.6,
						"FG3A": 2.5,
						"GP": 50,
						"MIN": 16.1,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .148 }
				},
				[
					[
						76,
						66,
						73,
						55,
						49,
						53,
						71,
						66
					],
					73,
					73,
					81,
					"nba-official-1629618-2026-09-23",
					0
				]
			],
			[
				"nba:1629622",
				"1629622",
				null,
				"Max Strus",
				[],
				"LAC",
				"2",
				"SG",
				"SF",
				"NBA2K",
				30,
				195.58,
				97.52235955,
				"./player-portraits/nba-1629622.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.8,
						"FG3A": 6.8,
						"GP": 12,
						"MIN": 24,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .17 }
				},
				[
					[
						83,
						63,
						71,
						61,
						44,
						55,
						74,
						65
					],
					78,
					78,
					58,
					"nba-official-1629622-2026-09-23",
					0
				]
			],
			[
				"nba:1629627",
				"1629627",
				null,
				"Zion Williamson",
				[],
				"NOP",
				"1",
				"PF",
				"PG",
				"NBA2K",
				26,
				198.12,
				128.82023308,
				"./player-portraits/nba-1629627.png",
				"2026-27",
				{
					"base": {
						"FGA": 13,
						"FG3A": .1,
						"GP": 62,
						"MIN": 29.7,
						"STL": 1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .25 }
				},
				[
					[
						78,
						86,
						70,
						61,
						62,
						56,
						88,
						67
					],
					86,
					86,
					76,
					"nba-official-1629627-2026-09-23",
					0
				]
			],
			[
				"nba:1629628",
				"1629628",
				null,
				"RJ Barrett",
				[],
				"TOR",
				"9",
				"SG",
				"SF",
				"NBA2K",
				26,
				198.12,
				97.06876718000001,
				"./player-portraits/nba-1629628.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.3,
						"FG3A": 5,
						"GP": 57,
						"MIN": 30.3,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .254 }
				},
				[
					[
						80,
						75,
						80,
						69,
						64,
						63,
						84,
						78
					],
					83,
					83,
					84,
					"nba-official-1629628-2026-09-23",
					0
				]
			],
			[
				"nba:1629630",
				"1629630",
				null,
				"Ja Morant",
				[],
				"POR",
				"12",
				"PG",
				"SG",
				"NBA2K",
				27,
				187.96,
				78.92507238,
				"./player-portraits/nba-1629630.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.1,
						"FG3A": 4.3,
						"GP": 20,
						"MIN": 28.4,
						"STL": 1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .305 }
				},
				[
					[
						76,
						72,
						89,
						69,
						56,
						44,
						86,
						75
					],
					84,
					84,
					62,
					"nba-official-1629630-2026-09-23",
					0
				]
			],
			[
				"nba:1629631",
				"1629631",
				null,
				"De'Andre Hunter",
				[],
				"SAC",
				"15",
				"SF",
				"PF",
				"NBA2K",
				28,
				200.66,
				100.24391377,
				"./player-portraits/nba-1629631.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.1,
						"FG3A": 5.5,
						"GP": 45,
						"MIN": 26.1,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .218 }
				},
				[
					[
						79,
						70,
						62,
						68,
						61,
						52,
						78,
						69
					],
					77,
					77,
					71,
					"nba-official-1629631-2026-09-23",
					0
				]
			],
			[
				"nba:1629632",
				"1629632",
				null,
				"Coby White",
				[],
				"CHA",
				"3",
				"PG",
				"SG",
				"NBA2K",
				26,
				193.04,
				95.2543977,
				"./player-portraits/nba-1629632.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.5,
						"FG3A": 6.4,
						"GP": 50,
						"MIN": 25,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .283 }
				},
				[
					[
						76,
						65,
						83,
						55,
						53,
						43,
						81,
						69
					],
					79,
					79,
					84,
					"nba-official-1629632-2026-09-23",
					0
				]
			],
			[
				"nba:1629636",
				"1629636",
				null,
				"Darius Garland",
				[],
				"LAC",
				"10",
				"PG",
				null,
				"NBA2K",
				26,
				185.42000000000002,
				87.08973504000001,
				"./player-portraits/nba-1629636.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.9,
						"FG3A": 6.8,
						"GP": 45,
						"MIN": 29.9,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .266 }
				},
				[
					[
						88,
						59,
						87,
						60,
						41,
						37,
						82,
						75
					],
					84,
					84,
					81,
					"nba-official-1629636-2026-09-23",
					0
				]
			],
			[
				"nba:1629637",
				"1629637",
				null,
				"Jaxson Hayes",
				[],
				"UTA",
				"11",
				"C",
				null,
				"NBA2K",
				26,
				213.36,
				99.79032140000001,
				"./player-portraits/nba-1629637.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 0,
						"GP": 66,
						"MIN": 18.3,
						"STL": .4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .124 }
				},
				[
					[
						70,
						80,
						37,
						54,
						78,
						70,
						73,
						63
					],
					78,
					78,
					84,
					"nba-official-1629637-2026-09-23",
					0
				]
			],
			[
				"nba:1629638",
				"1629638",
				null,
				"Nickeil Alexander-Walker",
				[],
				"ATL",
				"7",
				"SG",
				"PG",
				"NBA2K",
				28,
				195.58,
				92.98643585,
				"./player-portraits/nba-1629638.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.3,
						"FG3A": 8.1,
						"GP": 78,
						"MIN": 33.4,
						"STL": 1.3,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .23 }
				},
				[
					[
						86,
						67,
						72,
						79,
						62,
						45,
						77,
						83
					],
					84,
					84,
					88,
					"nba-official-1629638-2026-09-23",
					0
				]
			],
			[
				"nba:1629639",
				"1629639",
				null,
				"Tyler Herro",
				[],
				"MIL",
				"11",
				"SG",
				"PG",
				"NBA2K",
				26,
				195.58,
				88.45051215000001,
				"./player-portraits/nba-1629639.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.6,
						"FG3A": 6.7,
						"GP": 33,
						"MIN": 31.3,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .248 }
				},
				[
					[
						86,
						66,
						80,
						59,
						50,
						47,
						74,
						71
					],
					84,
					84,
					78,
					"nba-official-1629639-2026-09-23",
					0
				]
			],
			[
				"nba:1629640",
				"1629640",
				null,
				"Keldon Johnson",
				[],
				"SAS",
				"3",
				"SG",
				"SF",
				"NBA2K",
				26,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1629640.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.7,
						"FG3A": 3.3,
						"GP": 82,
						"MIN": 23.3,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .201 }
				},
				[
					[
						75,
						76,
						71,
						65,
						57,
						66,
						80,
						66
					],
					78,
					78,
					87,
					"nba-official-1629640-2026-09-23",
					0
				]
			],
			[
				"nba:1629645",
				"1629645",
				null,
				"Kevin Porter Jr.",
				[],
				"MIL",
				"7",
				"PG",
				"SG",
				"NBA2K",
				26,
				195.58,
				92.07925111,
				"./player-portraits/nba-1629645.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.5,
						"FG3A": 3.8,
						"GP": 38,
						"MIN": 33.2,
						"STL": 2.2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .236 }
				},
				[
					[
						80,
						66,
						82,
						73,
						52,
						54,
						76,
						68
					],
					79,
					79,
					76,
					"nba-official-1629645-2026-09-23",
					0
				]
			],
			[
				"nba:1629646",
				"1629646",
				null,
				"Charles Bassey",
				[],
				"GSW",
				"28",
				"C",
				null,
				"NBA2K",
				25,
				208.28,
				104.32624510000001,
				"./player-portraits/nba-1629646.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.6,
						"FG3A": 0,
						"GP": 13,
						"MIN": 11.7,
						"STL": .3,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .161 }
				},
				[
					[
						64,
						70,
						42,
						52,
						77,
						89,
						76,
						55
					],
					74,
					75,
					75,
					"nba-official-1629646-2026-09-23",
					0
				]
			],
			[
				"nba:1629651",
				"1629651",
				null,
				"Nic Claxton",
				[],
				"CHI",
				"9",
				"C",
				null,
				"NBA2K",
				27,
				210.82,
				97.52235955,
				"./player-portraits/nba-1629651.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.4,
						"FG3A": .3,
						"GP": 69,
						"MIN": 27.8,
						"STL": .7,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .175 }
				},
				[
					[
						71,
						77,
						49,
						70,
						81,
						68,
						79,
						70
					],
					80,
					80,
					82,
					"nba-official-1629651-2026-09-23",
					0
				]
			],
			[
				"nba:1629652",
				"1629652",
				null,
				"Luguentz Dort",
				[],
				"ATL",
				"5",
				"SF",
				"SG",
				"NBA2K",
				27,
				193.04,
				99.79032140000001,
				"./player-portraits/nba-1629652.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 5.4,
						"GP": 69,
						"MIN": 26.8,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .139 }
				},
				[
					[
						67,
						60,
						65,
						83,
						72,
						48,
						86,
						65
					],
					77,
					77,
					84,
					"nba-official-1629652-2026-09-23",
					0
				]
			],
			[
				"nba:1629655",
				"1629655",
				null,
				"Daniel Gafford",
				[],
				"DAL",
				"21",
				"C",
				null,
				"NBA2K",
				27,
				208.28,
				120.20197805000001,
				"./player-portraits/nba-1629655.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 0,
						"GP": 55,
						"MIN": 21.7,
						"STL": .8,
						"BLK": 1.3
					},
					"advanced": { "USG_PCT": .151 }
				},
				[
					[
						55,
						77,
						39,
						59,
						86,
						68,
						78,
						63
					],
					79,
					79,
					76,
					"nba-official-1629655-2026-09-23",
					0
				]
			],
			[
				"nba:1629656",
				"1629656",
				null,
				"Quentin Grimes",
				[],
				"LAL",
				"5",
				"SG",
				"SF",
				"NBA2K",
				26,
				195.58,
				93.89362059,
				"./player-portraits/nba-1629656.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.1,
						"FG3A": 5.1,
						"GP": 75,
						"MIN": 29.4,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .183 }
				},
				[
					[
						79,
						64,
						71,
						75,
						56,
						44,
						79,
						76
					],
					79,
					79,
					89,
					"nba-official-1629656-2026-09-23",
					0
				]
			],
			[
				"nba:1629660",
				"1629660",
				null,
				"Ty Jerome",
				[],
				"MEM",
				"2",
				"PG",
				"SG",
				"NBA2K",
				29,
				195.58,
				88.45051215000001,
				"./player-portraits/nba-1629660.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.3,
						"FG3A": 6.7,
						"GP": 15,
						"MIN": 22.6,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .332 }
				},
				[
					[
						88,
						64,
						86,
						49,
						41,
						44,
						68,
						71
					],
					86,
					86,
					54,
					"nba-official-1629660-2026-09-23",
					0
				]
			],
			[
				"nba:1629661",
				"1629661",
				null,
				"Cameron Johnson",
				[],
				"DEN",
				"23",
				"SF",
				"PF",
				"NBA2K",
				30,
				203.2,
				95.2543977,
				"./player-portraits/nba-1629661.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.8,
						"FG3A": 4.7,
						"GP": 54,
						"MIN": 30.5,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .144 }
				},
				[
					[
						78,
						70,
						55,
						65,
						54,
						47,
						75,
						70
					],
					79,
					79,
					75,
					"nba-official-1629661-2026-09-23",
					0
				]
			],
			[
				"nba:1629673",
				"1629673",
				null,
				"Jordan Poole",
				[],
				"NOP",
				"3",
				"PG",
				"SG",
				"NBA2K",
				27,
				193.04,
				87.99691978,
				"./player-portraits/nba-1629673.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.4,
						"FG3A": 7.4,
						"GP": 39,
						"MIN": 23.9,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .235 }
				},
				[
					[
						72,
						60,
						82,
						49,
						52,
						41,
						74,
						59
					],
					74,
					74,
					82,
					"nba-official-1629673-2026-09-23",
					0
				]
			],
			[
				"nba:1629674",
				"1629674",
				null,
				"Neemias Queta",
				[],
				"BOS",
				"88",
				"C",
				null,
				"NBA2K",
				27,
				213.36,
				112.49090776,
				"./player-portraits/nba-1629674.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": .1,
						"GP": 76,
						"MIN": 25.3,
						"STL": .8,
						"BLK": 1.3
					},
					"advanced": { "USG_PCT": .145 }
				},
				[
					[
						67,
						75,
						46,
						64,
						89,
						79,
						72,
						71
					],
					80,
					80,
					81,
					"nba-official-1629674-2026-09-23",
					0
				]
			],
			[
				"nba:1629675",
				"1629675",
				null,
				"Naz Reid",
				[],
				"CHA",
				"11",
				"PF",
				"C",
				"NBA2K",
				27,
				205.74,
				119.74838568000001,
				"./player-portraits/nba-1629675.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.3,
						"FG3A": 5.8,
						"GP": 77,
						"MIN": 26.1,
						"STL": 1,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .212 }
				},
				[
					[
						74,
						83,
						59,
						59,
						74,
						74,
						71,
						67
					],
					82,
					82,
					85,
					"nba-official-1629675-2026-09-23",
					0
				]
			],
			[
				"nba:1629680",
				"1629680",
				null,
				"Matisse Thybulle",
				[],
				"LAL",
				"4",
				"SF",
				"SG",
				"NBA2K",
				29,
				195.58,
				91.62565874,
				"./player-portraits/nba-1629680.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 3.1,
						"GP": 30,
						"MIN": 16,
						"STL": 2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .144 }
				},
				[
					[
						69,
						55,
						52,
						90,
						76,
						42,
						78,
						69
					],
					77,
					77,
					61,
					"nba-official-1629680-2026-09-23",
					0
				]
			],
			[
				"nba:1629684",
				"1629684",
				null,
				"Grant Williams",
				[],
				"CHA",
				"2",
				"PF",
				"C",
				"NBA2K",
				27,
				200.66,
				107.04779932000001,
				"./player-portraits/nba-1629684.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 3.7,
						"GP": 36,
						"MIN": 19.8,
						"STL": .5,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .132 }
				},
				[
					[
						75,
						69,
						63,
						59,
						65,
						63,
						72,
						63
					],
					74,
					74,
					68,
					"nba-official-1629684-2026-09-23",
					0
				]
			],
			[
				"nba:1629723",
				"1629723",
				null,
				"John Konchar",
				[],
				"NYK",
				"55",
				"SF",
				"PF",
				"NBA2K",
				30,
				195.58,
				95.2543977,
				"./player-portraits/nba-1629723.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.6,
						"FG3A": 1.8,
						"GP": 56,
						"MIN": 19.9,
						"STL": 1.5,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .09 }
				},
				[
					[
						71,
						64,
						69,
						64,
						57,
						62,
						73,
						61
					],
					73,
					73,
					74,
					"nba-official-1629723-2026-09-23",
					2
				]
			],
			[
				"nba:1629731",
				"1629731",
				null,
				"Dean Wade",
				[],
				"PHI",
				"32",
				"PF",
				"C",
				"NBA2K",
				29,
				205.74,
				103.41906036,
				"./player-portraits/nba-1629731.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.7,
						"FG3A": 3.3,
						"GP": 59,
						"MIN": 22.3,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .097 }
				},
				[
					[
						71,
						76,
						54,
						83,
						75,
						56,
						77,
						69
					],
					77,
					77,
					73,
					"nba-official-1629731-2026-09-23",
					0
				]
			],
			[
				"nba:1629750",
				"1629750",
				null,
				"Javonte Green",
				[],
				"DET",
				"31",
				"PF",
				"SF",
				"NBA2K",
				33,
				195.58,
				92.98643585,
				"./player-portraits/nba-1629750.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 3,
						"GP": 82,
						"MIN": 17.6,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .143 }
				},
				[
					[
						73,
						68,
						61,
						75,
						68,
						48,
						75,
						70
					],
					75,
					75,
					77,
					"nba-official-1629750-2026-09-23",
					0
				]
			],
			[
				"nba:1630162",
				"1630162",
				null,
				"Anthony Edwards",
				[],
				"MIN",
				"5",
				"SG",
				"SF",
				"NBA2K",
				25,
				193.04,
				102.05828325,
				"./player-portraits/nba-1630162.png",
				"2026-27",
				{
					"base": {
						"FGA": 20.2,
						"FG3A": 8.4,
						"GP": 61,
						"MIN": 35,
						"STL": 1.4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .309 }
				},
				[
					[
						91,
						87,
						82,
						79,
						68,
						51,
						89,
						86
					],
					95,
					96,
					91,
					"nba-official-1630162-2026-09-23",
					0
				]
			],
			[
				"nba:1630163",
				"1630163",
				null,
				"LaMelo Ball",
				[],
				"MIN",
				"1",
				"PG",
				"SG",
				"NBA2K",
				25,
				200.66,
				81.6466266,
				"./player-portraits/nba-1630163.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.3,
						"FG3A": 10.3,
						"GP": 72,
						"MIN": 28,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .306 }
				},
				[
					[
						85,
						69,
						92,
						79,
						52,
						47,
						80,
						84
					],
					87,
					88,
					82,
					"nba-official-1630163-2026-09-23",
					0
				]
			],
			[
				"nba:1630164",
				"1630164",
				null,
				"James Wiseman",
				[],
				"NYK",
				"11",
				"C",
				null,
				"NBA2K",
				25,
				210.82,
				108.8621688,
				"./player-portraits/nba-1630164.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": 0,
						"GP": 4,
						"MIN": 14.6,
						"STL": 0,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .114 }
				},
				[
					[
						62,
						73,
						56,
						50,
						71,
						81,
						69,
						58
					],
					71,
					72,
					77,
					"nba-official-1630164-2026-09-23",
					0
				]
			],
			[
				"nba:1630166",
				"1630166",
				null,
				"Deni Avdija",
				[],
				"POR",
				"8",
				"SF",
				"SG",
				"NBA2K",
				25,
				203.2,
				103.41906036,
				"./player-portraits/nba-1630166.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.1,
						"FG3A": 6,
						"GP": 66,
						"MIN": 33.3,
						"STL": .8,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .285 }
				},
				[
					[
						86,
						72,
						77,
						73,
						65,
						59,
						82,
						83
					],
					89,
					90,
					89,
					"nba-official-1630166-2026-09-23",
					0
				]
			],
			[
				"nba:1630167",
				"1630167",
				null,
				"Obi Toppin",
				[],
				"IND",
				"1",
				"PF",
				"C",
				"NBA2K",
				28,
				205.74,
				99.79032140000001,
				"./player-portraits/nba-1630167.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.3,
						"FG3A": 4.4,
						"GP": 24,
						"MIN": 17.7,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .241 }
				},
				[
					[
						76,
						84,
						55,
						44,
						59,
						64,
						76,
						57
					],
					79,
					79,
					65,
					"nba-official-1630167-2026-09-23",
					0
				]
			],
			[
				"nba:1630168",
				"1630168",
				null,
				"Onyeka Okongwu",
				[],
				"ATL",
				"17",
				"C",
				null,
				"NBA2K",
				25,
				208.28,
				108.8621688,
				"./player-portraits/nba-1630168.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.6,
						"FG3A": 5.2,
						"GP": 74,
						"MIN": 31,
						"STL": 1.1,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .189 }
				},
				[
					[
						83,
						80,
						52,
						63,
						76,
						74,
						80,
						71
					],
					82,
					83,
					89,
					"nba-official-1630168-2026-09-23",
					0
				]
			],
			[
				"nba:1630169",
				"1630169",
				null,
				"Tyrese Haliburton",
				[],
				"IND",
				"0",
				"PG",
				"SG",
				"NBA2K",
				26,
				195.58,
				83.91458845000001,
				"./player-portraits/nba-1630169.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						88,
						70,
						93,
						74,
						64,
						44,
						81,
						83
					],
					90,
					90,
					64,
					"nba-official-1630169-2026-09-23",
					0
				]
			],
			[
				"nba:1630170",
				"1630170",
				null,
				"Devin Vassell",
				[],
				"SAS",
				"24",
				"SF",
				"PF",
				"NBA2K",
				26,
				195.58,
				90.718474,
				"./player-portraits/nba-1630170.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.3,
						"FG3A": 6.4,
						"GP": 67,
						"MIN": 30.5,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .176 }
				},
				[
					[
						79,
						67,
						72,
						82,
						62,
						46,
						77,
						72
					],
					81,
					81,
					85,
					"nba-official-1630170-2026-09-23",
					0
				]
			],
			[
				"nba:1630171",
				"1630171",
				null,
				"Isaac Okoro",
				[],
				"CHI",
				"35",
				"SF",
				"SG",
				"NBA2K",
				25,
				193.04,
				102.05828325,
				"./player-portraits/nba-1630171.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.3,
						"FG3A": 3.5,
						"GP": 63,
						"MIN": 26.9,
						"STL": .7,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .137 }
				},
				[
					[
						64,
						63,
						64,
						74,
						67,
						43,
						81,
						68
					],
					75,
					76,
					85,
					"nba-official-1630171-2026-09-23",
					0
				]
			],
			[
				"nba:1630172",
				"1630172",
				null,
				"Patrick Williams",
				[],
				"CHI",
				"44",
				"PF",
				"SF",
				"NBA2K",
				25,
				198.12,
				106.59420695,
				"./player-portraits/nba-1630172.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 3.8,
						"GP": 72,
						"MIN": 20.5,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						75,
						59,
						62,
						68,
						68,
						49,
						74,
						66
					],
					75,
					76,
					86,
					"nba-official-1630172-2026-09-23",
					0
				]
			],
			[
				"nba:1630173",
				"1630173",
				null,
				"Precious Achiuwa",
				[],
				"SAC",
				"9",
				"PF",
				"C",
				"NBA2K",
				27,
				203.2,
				110.22294591,
				"./player-portraits/nba-1630173.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.2,
						"FG3A": 1.3,
						"GP": 73,
						"MIN": 23.9,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .172 }
				},
				[
					[
						68,
						73,
						46,
						66,
						79,
						73,
						79,
						66
					],
					77,
					77,
					83,
					"nba-official-1630173-2026-09-23",
					0
				]
			],
			[
				"nba:1630174",
				"1630174",
				null,
				"Aaron Nesmith",
				[],
				"IND",
				"23",
				"SF",
				"SG",
				"NBA2K",
				26,
				195.58,
				97.52235955,
				"./player-portraits/nba-1630174.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.4,
						"FG3A": 6.2,
						"GP": 45,
						"MIN": 29.7,
						"STL": .6,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .19 }
				},
				[
					[
						76,
						65,
						63,
						66,
						66,
						43,
						79,
						71
					],
					78,
					78,
					72,
					"nba-official-1630174-2026-09-23",
					0
				]
			],
			[
				"nba:1630178",
				"1630178",
				null,
				"Tyrese Maxey",
				[],
				"PHI",
				"0",
				"PG",
				"SG",
				"NBA2K",
				25,
				187.96,
				90.718474,
				"./player-portraits/nba-1630178.png",
				"2026-27",
				{
					"base": {
						"FGA": 21.4,
						"FG3A": 8.6,
						"GP": 70,
						"MIN": 38,
						"STL": 1.9,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .286 }
				},
				[
					[
						90,
						69,
						86,
						72,
						57,
						41,
						85,
						78
					],
					93,
					94,
					90,
					"nba-official-1630178-2026-09-23",
					0
				]
			],
			[
				"nba:1630180",
				"1630180",
				null,
				"Saddiq Bey",
				[],
				"NOP",
				"41",
				"SF",
				"PF",
				"NBA2K",
				27,
				203.2,
				97.52235955,
				"./player-portraits/nba-1630180.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.4,
						"FG3A": 5.7,
						"GP": 72,
						"MIN": 31.2,
						"STL": .9,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .213 }
				},
				[
					[
						81,
						77,
						66,
						62,
						62,
						53,
						75,
						74
					],
					81,
					81,
					83,
					"nba-official-1630180-2026-09-23",
					0
				]
			],
			[
				"nba:1630182",
				"1630182",
				null,
				"Josh Green",
				[],
				"UTA",
				"10",
				"SF",
				"SG",
				"NBA2K",
				25,
				198.12,
				90.718474,
				"./player-portraits/nba-1630182.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": 2.4,
						"GP": 58,
						"MIN": 15.7,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .104 }
				},
				[
					[
						68,
						63,
						63,
						69,
						53,
						39,
						82,
						62
					],
					73,
					74,
					82,
					"nba-official-1630182-2026-09-23",
					0
				]
			],
			[
				"nba:1630183",
				"1630183",
				null,
				"Jaden McDaniels",
				[],
				"MIN",
				"3",
				"SF",
				"PF",
				"NBA2K",
				25,
				205.74,
				83.91458845000001,
				"./player-portraits/nba-1630183.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.1,
						"FG3A": 3.4,
						"GP": 73,
						"MIN": 31.7,
						"STL": 1.1,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .182 }
				},
				[
					[
						82,
						72,
						59,
						81,
						81,
						57,
						82,
						74
					],
					85,
					86,
					91,
					"nba-official-1630183-2026-09-23",
					0
				]
			],
			[
				"nba:1630188",
				"1630188",
				null,
				"Jalen Smith",
				[],
				"CHI",
				"25",
				"C",
				"PF",
				"NBA2K",
				26,
				203.2,
				110.67653828,
				"./player-portraits/nba-1630188.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 4.2,
						"GP": 53,
						"MIN": 20.7,
						"STL": .5,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .183 }
				},
				[
					[
						76,
						76,
						40,
						48,
						70,
						81,
						75,
						61
					],
					78,
					78,
					77,
					"nba-official-1630188-2026-09-23",
					0
				]
			],
			[
				"nba:1630191",
				"1630191",
				null,
				"Isaiah Stewart",
				[],
				"MEM",
				"28",
				"C",
				"PF",
				"NBA2K",
				25,
				203.2,
				113.3980925,
				"./player-portraits/nba-1630191.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.9,
						"FG3A": 2.1,
						"GP": 58,
						"MIN": 22.7,
						"STL": .3,
						"BLK": 1.6
					},
					"advanced": { "USG_PCT": .164 }
				},
				[
					[
						76,
						78,
						42,
						64,
						85,
						57,
						75,
						65
					],
					79,
					80,
					83,
					"nba-official-1630191-2026-09-23",
					0
				]
			],
			[
				"nba:1630192",
				"1630192",
				null,
				"Zeke Nnaji",
				[],
				"DEN",
				"22",
				"C",
				"PF",
				"NBA2K",
				25,
				208.28,
				108.8621688,
				"./player-portraits/nba-1630192.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": 1,
						"GP": 52,
						"MIN": 12,
						"STL": .3,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						67,
						72,
						38,
						50,
						67,
						63,
						79,
						47
					],
					71,
					72,
					83,
					"nba-official-1630192-2026-09-23",
					0
				]
			],
			[
				"nba:1630193",
				"1630193",
				null,
				"Immanuel Quickley",
				[],
				"TOR",
				"5",
				"PG",
				"SG",
				"NBA2K",
				27,
				187.96,
				86.1825503,
				"./player-portraits/nba-1630193.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.9,
						"FG3A": 6.8,
						"GP": 70,
						"MIN": 31.9,
						"STL": 1.3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .206 }
				},
				[
					[
						86,
						67,
						80,
						71,
						49,
						50,
						79,
						81
					],
					82,
					82,
					83,
					"nba-official-1630193-2026-09-23",
					0
				]
			],
			[
				"nba:1630194",
				"1630194",
				null,
				"Paul Reed",
				[],
				"DET",
				"7",
				"C",
				"PF",
				"NBA2K",
				27,
				205.74,
				95.2543977,
				"./player-portraits/nba-1630194.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.2,
						"FG3A": .6,
						"GP": 65,
						"MIN": 13.9,
						"STL": .9,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .2 }
				},
				[
					[
						77,
						80,
						47,
						49,
						70,
						76,
						67,
						57
					],
					79,
					79,
					82,
					"nba-official-1630194-2026-09-23",
					0
				]
			],
			[
				"nba:1630198",
				"1630198",
				null,
				"Isaiah Joe",
				[],
				"DET",
				"11",
				"SG",
				"SF",
				"NBA2K",
				27,
				193.04,
				74.84274105,
				"./player-portraits/nba-1630198.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 6,
						"GP": 71,
						"MIN": 21.2,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						83,
						64,
						64,
						59,
						48,
						45,
						72,
						62
					],
					77,
					77,
					80,
					"nba-official-1630198-2026-09-23",
					0
				]
			],
			[
				"nba:1630200",
				"1630200",
				null,
				"Tre Jones",
				[],
				"CHI",
				"30",
				"PG",
				null,
				"NBA2K",
				26,
				185.42000000000002,
				86.1825503,
				"./player-portraits/nba-1630200.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.5,
						"FG3A": 2,
						"GP": 65,
						"MIN": 27,
						"STL": 1.2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .186 }
				},
				[
					[
						82,
						59,
						81,
						72,
						51,
						44,
						76,
						73
					],
					79,
					79,
					84,
					"nba-official-1630200-2026-09-23",
					0
				]
			],
			[
				"nba:1630202",
				"1630202",
				null,
				"Payton Pritchard",
				[],
				"BOS",
				"11",
				"PG",
				null,
				"NBA2K",
				28,
				185.42000000000002,
				88.45051215000001,
				"./player-portraits/nba-1630202.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.8,
						"FG3A": 7.1,
						"GP": 79,
						"MIN": 32.3,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						89,
						61,
						80,
						50,
						43,
						46,
						71,
						69
					],
					82,
					82,
					87,
					"nba-official-1630202-2026-09-23",
					0
				]
			],
			[
				"nba:1630208",
				"1630208",
				null,
				"Nick Richards",
				[],
				"MIA",
				"8",
				"C",
				null,
				"NBA2K",
				28,
				210.82,
				111.13013065000001,
				"./player-portraits/nba-1630208.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.2,
						"FG3A": .4,
						"GP": 48,
						"MIN": 14.6,
						"STL": .2,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .176 }
				},
				[
					[
						61,
						62,
						37,
						50,
						76,
						84,
						76,
						56
					],
					73,
					73,
					76,
					"nba-official-1630208-2026-09-23",
					0
				]
			],
			[
				"nba:1630217",
				"1630217",
				null,
				"Desmond Bane",
				[],
				"ORL",
				"3",
				"SG",
				"SF",
				"NBA2K",
				28,
				198.12,
				97.52235955,
				"./player-portraits/nba-1630217.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.7,
						"FG3A": 5.2,
						"GP": 82,
						"MIN": 33.6,
						"STL": 1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .224 }
				},
				[
					[
						85,
						68,
						71,
						70,
						62,
						49,
						77,
						79
					],
					83,
					83,
					87,
					"nba-official-1630217-2026-09-23",
					0
				]
			],
			[
				"nba:1630224",
				"1630224",
				null,
				"Jalen Green",
				[],
				"PHX",
				"4",
				"PG",
				"SG",
				"NBA2K",
				24,
				193.04,
				84.36818082,
				"./player-portraits/nba-1630224.png",
				"2026-27",
				{
					"base": {
						"FGA": 16,
						"FG3A": 7.1,
						"GP": 32,
						"MIN": 25.9,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .309 }
				},
				[
					[
						77,
						71,
						78,
						58,
						53,
						48,
						83,
						66
					],
					78,
					80,
					79,
					"nba-official-1630224-2026-09-23",
					0
				]
			],
			[
				"nba:1630228",
				"1630228",
				null,
				"Jonathan Kuminga",
				[],
				"MIN",
				"24",
				"PF",
				"SF",
				"NBA2K",
				23,
				200.66,
				102.05828325,
				"./player-portraits/nba-1630228.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.4,
						"FG3A": 2.9,
						"GP": 36,
						"MIN": 23.1,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .226 }
				},
				[
					[
						79,
						76,
						66,
						64,
						66,
						57,
						83,
						70
					],
					79,
					82,
					80,
					"nba-official-1630228-2026-09-23",
					0
				]
			],
			[
				"nba:1630230",
				"1630230",
				null,
				"Naji Marshall",
				[],
				"DAL",
				"3",
				"SF",
				"PG",
				"NBA2K",
				28,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1630230.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.1,
						"FG3A": 2.9,
						"GP": 74,
						"MIN": 29.5,
						"STL": 1.1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .2 }
				},
				[
					[
						77,
						74,
						72,
						61,
						53,
						45,
						72,
						67
					],
					79,
					79,
					83,
					"nba-official-1630230-2026-09-23",
					0
				]
			],
			[
				"nba:1630241",
				"1630241",
				null,
				"Sam Merrill",
				[],
				"CLE",
				"5",
				"SG",
				"SF",
				"NBA2K",
				30,
				193.04,
				92.98643585,
				"./player-portraits/nba-1630241.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.3,
						"FG3A": 7.2,
						"GP": 52,
						"MIN": 26.5,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						81,
						57,
						69,
						59,
						47,
						50,
						64,
						71
					],
					77,
					77,
					70,
					"nba-official-1630241-2026-09-23",
					0
				]
			],
			[
				"nba:1630245",
				"1630245",
				null,
				"Ayo Dosunmu",
				[],
				"MIN",
				"13",
				"SG",
				"PG",
				"NBA2K",
				26,
				193.04,
				91.17206637000001,
				"./player-portraits/nba-1630245.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.8,
						"FG3A": 4.1,
						"GP": 69,
						"MIN": 27.3,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .197 }
				},
				[
					[
						86,
						67,
						74,
						66,
						52,
						50,
						75,
						72
					],
					83,
					83,
					89,
					"nba-official-1630245-2026-09-23",
					0
				]
			],
			[
				"nba:1630249",
				"1630249",
				null,
				"Vít Krejčí",
				[],
				"POR",
				"27",
				"SF",
				"PG",
				"NBA2K",
				26,
				203.2,
				88.45051215000001,
				"./player-portraits/nba-1630249.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 5,
						"GP": 65,
						"MIN": 21.4,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						76,
						66,
						66,
						54,
						52,
						43,
						73,
						63
					],
					73,
					73,
					80,
					"nba-official-1630249-2026-09-23",
					0
				]
			],
			[
				"nba:1630256",
				"1630256",
				null,
				"Jae'Sean Tate",
				[],
				"HOU",
				"8",
				"SF",
				"PF",
				"NBA2K",
				30,
				193.04,
				104.32624510000001,
				"./player-portraits/nba-1630256.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": .7,
						"GP": 46,
						"MIN": 8.8,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						65,
						78,
						65,
						69,
						63,
						59,
						78,
						59
					],
					72,
					72,
					73,
					"nba-official-1630256-2026-09-23",
					0
				]
			],
			[
				"nba:1630264",
				"1630264",
				null,
				"Anthony Gill",
				[],
				"WAS",
				"16",
				"PF",
				"C",
				"NBA2K",
				33,
				200.66,
				104.32624510000001,
				"./player-portraits/nba-1630264.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.9,
						"FG3A": .9,
						"GP": 55,
						"MIN": 17.3,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .116 }
				},
				[
					[
						75,
						78,
						48,
						54,
						61,
						56,
						76,
						57
					],
					72,
					72,
					76,
					"nba-official-1630264-2026-09-23",
					2
				]
			],
			[
				"nba:1630311",
				"1630311",
				null,
				"Pat Spencer",
				[],
				"PHX",
				"61",
				"PG",
				"SG",
				"NBA2K",
				30,
				187.96,
				92.98643585,
				"./player-portraits/nba-1630311.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 2.5,
						"GP": 66,
						"MIN": 18.6,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .185 }
				},
				[
					[
						78,
						63,
						78,
						51,
						43,
						49,
						76,
						62
					],
					75,
					75,
					79,
					"nba-official-1630311-2026-09-23",
					2
				]
			],
			[
				"nba:1630314",
				"1630314",
				null,
				"Brandon Williams",
				[],
				"GSW",
				"12",
				"PG",
				null,
				"NBA2K",
				26,
				185.42000000000002,
				86.1825503,
				"./player-portraits/nba-1630314.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.3,
						"FG3A": 2.3,
						"GP": 66,
						"MIN": 22.2,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .242 }
				},
				[
					[
						80,
						61,
						79,
						57,
						46,
						47,
						75,
						67
					],
					77,
					77,
					77,
					"nba-official-1630314-2026-09-23",
					0
				]
			],
			[
				"nba:1630529",
				"1630529",
				null,
				"Herbert Jones",
				[],
				"NOP",
				"2",
				"SG",
				"SF",
				"NBA2K",
				27,
				200.66,
				93.44002822,
				"./player-portraits/nba-1630529.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.5,
						"FG3A": 4.6,
						"GP": 56,
						"MIN": 28.4,
						"STL": 1.6,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						63,
						63,
						65,
						82,
						77,
						47,
						78,
						67
					],
					75,
					75,
					75,
					"nba-official-1630529-2026-09-23",
					0
				]
			],
			[
				"nba:1630530",
				"1630530",
				null,
				"Trey Murphy III",
				[],
				"NOP",
				"25",
				"SF",
				"SG",
				"NBA2K",
				26,
				203.2,
				93.44002822,
				"./player-portraits/nba-1630530.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.9,
						"FG3A": 8.6,
						"GP": 66,
						"MIN": 35.5,
						"STL": 1.5,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .223 }
				},
				[
					[
						79,
						68,
						64,
						62,
						62,
						53,
						80,
						70
					],
					82,
					82,
					88,
					"nba-official-1630530-2026-09-23",
					0
				]
			],
			[
				"nba:1630532",
				"1630532",
				null,
				"Franz Wagner",
				[],
				"ORL",
				"22",
				"SF",
				"PF",
				"NBA2K",
				25,
				208.28,
				99.79032140000001,
				"./player-portraits/nba-1630532.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.9,
						"FG3A": 4.1,
						"GP": 34,
						"MIN": 30,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .256 }
				},
				[
					[
						84,
						77,
						84,
						67,
						57,
						59,
						76,
						81
					],
					88,
					89,
					78,
					"nba-official-1630532-2026-09-23",
					0
				]
			],
			[
				"nba:1630533",
				"1630533",
				null,
				"Ziaire Williams",
				[],
				"LAL",
				"11",
				"SF",
				"PF",
				"NBA2K",
				25,
				205.74,
				83.91458845000001,
				"./player-portraits/nba-1630533.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 4.5,
						"GP": 56,
						"MIN": 22.9,
						"STL": 1.4,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .179 }
				},
				[
					[
						77,
						69,
						62,
						76,
						59,
						45,
						81,
						67
					],
					78,
					79,
					80,
					"nba-official-1630533-2026-09-23",
					0
				]
			],
			[
				"nba:1630534",
				"1630534",
				null,
				"Ochai Agbaji",
				[],
				"NYK",
				"30",
				"SF",
				"PF",
				"NBA2K",
				26,
				195.58,
				97.52235955,
				"./player-portraits/nba-1630534.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.1,
						"GP": 62,
						"MIN": 15.7,
						"STL": .4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						69,
						68,
						62,
						68,
						62,
						52,
						81,
						64
					],
					73,
					73,
					88,
					"nba-official-1630534-2026-09-23",
					2
				]
			],
			[
				"nba:1630538",
				"1630538",
				null,
				"Bones Hyland",
				[],
				"MIN",
				"8",
				"PG",
				null,
				"NBA2K",
				26,
				187.96,
				76.65711053,
				"./player-portraits/nba-1630538.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 4.2,
						"GP": 71,
						"MIN": 16.6,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .197 }
				},
				[
					[
						83,
						56,
						78,
						68,
						48,
						41,
						76,
						71
					],
					78,
					78,
					85,
					"nba-official-1630538-2026-09-23",
					2
				]
			],
			[
				"nba:1630540",
				"1630540",
				null,
				"Miles McBride",
				[],
				"NYK",
				"2",
				"SG",
				"PG",
				"NBA2K",
				26,
				187.96,
				88.45051215000001,
				"./player-portraits/nba-1630540.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.9,
						"FG3A": 6.6,
						"GP": 41,
						"MIN": 26.3,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .174 }
				},
				[
					[
						81,
						55,
						72,
						75,
						56,
						39,
						79,
						75
					],
					78,
					78,
					76,
					"nba-official-1630540-2026-09-23",
					0
				]
			],
			[
				"nba:1630541",
				"1630541",
				null,
				"Moses Moody",
				[],
				"GSW",
				"4",
				"SF",
				"SG",
				"NBA2K",
				24,
				195.58,
				95.70799007000001,
				"./player-portraits/nba-1630541.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.3,
						"FG3A": 6.3,
						"GP": 60,
						"MIN": 25.7,
						"STL": 1,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .174 }
				},
				[
					[
						76,
						66,
						64,
						65,
						66,
						49,
						76,
						64
					],
					76,
					78,
					83,
					"nba-official-1630541-2026-09-23",
					0
				]
			],
			[
				"nba:1630543",
				"1630543",
				null,
				"Isaiah Jackson",
				[],
				"LAC",
				"23",
				"C",
				null,
				"NBA2K",
				24,
				203.2,
				92.98643585,
				"./player-portraits/nba-1630543.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": .1,
						"GP": 55,
						"MIN": 16.5,
						"STL": .7,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .152 }
				},
				[
					[
						68,
						73,
						47,
						60,
						71,
						76,
						79,
						55
					],
					77,
					79,
					73,
					"nba-official-1630543-2026-09-23",
					0
				]
			],
			[
				"nba:1630544",
				"1630544",
				null,
				"Tre Mann",
				[],
				"WAS",
				"23",
				"PG",
				"SG",
				"NBA2K",
				25,
				193.04,
				80.73944186,
				"./player-portraits/nba-1630544.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 2.9,
						"GP": 53,
						"MIN": 12.6,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .231 }
				},
				[
					[
						74,
						61,
						76,
						54,
						48,
						51,
						72,
						64
					],
					73,
					74,
					77,
					"nba-official-1630544-2026-09-23",
					2
				]
			],
			[
				"nba:1630545",
				"1630545",
				null,
				"Terrence Shannon Jr",
				[],
				"MIN",
				"4",
				"SF",
				"PF",
				"NBA2K",
				26,
				198.12,
				97.52235955,
				"./player-portraits/nba-1630545.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 1.8,
						"GP": 43,
						"MIN": 12.5,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						77,
						69,
						75,
						58,
						50,
						52,
						82,
						63
					],
					78,
					78,
					71,
					"nba-official-1630545-2026-09-23",
					0
				]
			],
			[
				"nba:1630549",
				"1630549",
				null,
				"Day'Ron Sharpe",
				[],
				"BKN",
				"20",
				"C",
				null,
				"NBA2K",
				24,
				208.28,
				120.20197805000001,
				"./player-portraits/nba-1630549.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": .6,
						"GP": 62,
						"MIN": 18.7,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .19 }
				},
				[
					[
						74,
						69,
						63,
						58,
						74,
						80,
						74,
						69
					],
					78,
					80,
					79,
					"nba-official-1630549-2026-09-23",
					0
				]
			],
			[
				"nba:1630551",
				"1630551",
				null,
				"Justin Champagnie",
				[],
				"WAS",
				"9",
				"PF",
				"SF",
				"NBA2K",
				25,
				198.12,
				93.44002822,
				"./player-portraits/nba-1630551.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 2.4,
						"GP": 69,
						"MIN": 20,
						"STL": .9,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .161 }
				},
				[
					[
						76,
						65,
						60,
						70,
						63,
						73,
						76,
						71
					],
					76,
					77,
					86,
					"nba-official-1630551-2026-09-23",
					0
				]
			],
			[
				"nba:1630552",
				"1630552",
				null,
				"Jalen Johnson",
				[],
				"ATL",
				"1",
				"PF",
				"SF",
				"NBA2K",
				24,
				203.2,
				99.33672903,
				"./player-portraits/nba-1630552.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.1,
						"FG3A": 4.7,
						"GP": 72,
						"MIN": 35.2,
						"STL": 1.2,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .264 }
				},
				[
					[
						80,
						86,
						80,
						56,
						60,
						72,
						78,
						72
					],
					86,
					88,
					86,
					"nba-official-1630552-2026-09-23",
					0
				]
			],
			[
				"nba:1630557",
				"1630557",
				null,
				"Corey Kispert",
				[],
				"ATL",
				"24",
				"SG",
				"SF",
				"NBA2K",
				27,
				198.12,
				101.60469088,
				"./player-portraits/nba-1630557.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.8,
						"FG3A": 4.1,
						"GP": 58,
						"MIN": 18.6,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .179 }
				},
				[
					[
						76,
						60,
						65,
						61,
						56,
						47,
						74,
						64
					],
					73,
					73,
					81,
					"nba-official-1630557-2026-09-23",
					0
				]
			],
			[
				"nba:1630558",
				"1630558",
				null,
				"Davion Mitchell",
				[],
				"MIA",
				"2",
				"PG",
				null,
				"NBA2K",
				28,
				182.88,
				91.62565874,
				"./player-portraits/nba-1630558.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 3.3,
						"GP": 70,
						"MIN": 28.6,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .137 }
				},
				[
					[
						82,
						57,
						88,
						78,
						63,
						37,
						81,
						83
					],
					83,
					83,
					84,
					"nba-official-1630558-2026-09-23",
					0
				]
			],
			[
				"nba:1630559",
				"1630559",
				null,
				"Austin Reaves",
				[],
				"LAL",
				"15",
				"SG",
				"PG",
				"MANUAL_OVERRIDE",
				28,
				195.58,
				89.35769689,
				"./player-portraits/nba-1630559.png",
				"2026-27",
				{
					"base": {
						"FGA": 14.9,
						"FG3A": 6.4,
						"GP": 51,
						"MIN": 34.5,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .258 }
				},
				[
					[
						87,
						65,
						82,
						59,
						48,
						42,
						78,
						78
					],
					89,
					89,
					78,
					"nba-official-1630559-2026-09-23",
					0
				]
			],
			[
				"nba:1630567",
				"1630567",
				null,
				"Scottie Barnes",
				[],
				"TOR",
				"4",
				"PF",
				"PG",
				"NBA2K",
				25,
				203.2,
				107.50139169,
				"./player-portraits/nba-1630567.png",
				"2026-27",
				{
					"base": {
						"FGA": 14,
						"FG3A": 2.8,
						"GP": 80,
						"MIN": 33.5,
						"STL": 1.4,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .226 }
				},
				[
					[
						83,
						85,
						80,
						92,
						83,
						71,
						86,
						87
					],
					88,
					89,
					94,
					"nba-official-1630567-2026-09-23",
					0
				]
			],
			[
				"nba:1630568",
				"1630568",
				null,
				"Luka Garza",
				[],
				"BOS",
				"52",
				"PF",
				"C",
				"NBA2K",
				27,
				208.28,
				110.22294591,
				"./player-portraits/nba-1630568.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.2,
						"FG3A": 1.8,
						"GP": 69,
						"MIN": 16.2,
						"STL": .4,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						80,
						75,
						49,
						39,
						58,
						66,
						58,
						56
					],
					76,
					76,
					79,
					"nba-official-1630568-2026-09-23",
					0
				]
			],
			[
				"nba:1630570",
				"1630570",
				null,
				"Trendon Watford",
				[],
				"NOP",
				"9",
				"PF",
				"C",
				"NBA2K",
				25,
				203.2,
				111.13013065000001,
				"./player-portraits/nba-1630570.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": .9,
						"GP": 53,
						"MIN": 16.3,
						"STL": .3,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .17 }
				},
				[
					[
						71,
						79,
						64,
						47,
						61,
						63,
						74,
						59
					],
					74,
					75,
					77,
					"nba-official-1630570-2026-09-23",
					0
				]
			],
			[
				"nba:1630572",
				"1630572",
				null,
				"Sandro Mamukelashvili",
				[],
				"LAL",
				"54",
				"PF",
				"C",
				"NBA2K",
				27,
				205.74,
				108.8621688,
				"./player-portraits/nba-1630572.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": 3.7,
						"GP": 80,
						"MIN": 21.9,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						79,
						73,
						57,
						51,
						64,
						60,
						71,
						67
					],
					78,
					78,
					81,
					"nba-official-1630572-2026-09-23",
					0
				]
			],
			[
				"nba:1630573",
				"1630573",
				null,
				"Sam Hauser",
				[],
				"BOS",
				"30",
				"SF",
				"PF",
				"NBA2K",
				28,
				200.66,
				98.42954429000001,
				"./player-portraits/nba-1630573.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 6.5,
						"GP": 78,
						"MIN": 24.8,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .141 }
				},
				[
					[
						85,
						60,
						49,
						48,
						47,
						53,
						70,
						62
					],
					77,
					77,
					82,
					"nba-official-1630573-2026-09-23",
					0
				]
			],
			[
				"nba:1630574",
				"1630574",
				null,
				"Ariel Hukporti",
				[],
				"PHI",
				"55",
				"C",
				null,
				"NBA2K",
				24,
				213.36,
				111.58372302000001,
				"./player-portraits/nba-1630574.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.5,
						"FG3A": .1,
						"GP": 54,
						"MIN": 9.2,
						"STL": .2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .104 }
				},
				[
					[
						55,
						57,
						42,
						41,
						72,
						79,
						65,
						53
					],
					72,
					74,
					81,
					"nba-official-1630574-2026-09-23",
					0
				]
			],
			[
				"nba:1630577",
				"1630577",
				null,
				"Julian Champagnie",
				[],
				"SAS",
				"30",
				"SF",
				"PF",
				"NBA2K",
				25,
				200.66,
				98.42954429000001,
				"./player-portraits/nba-1630577.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.4,
						"FG3A": 6.2,
						"GP": 82,
						"MIN": 27.6,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .146 }
				},
				[
					[
						80,
						63,
						61,
						67,
						58,
						52,
						73,
						71
					],
					79,
					80,
					93,
					"nba-official-1630577-2026-09-23",
					0
				]
			],
			[
				"nba:1630578",
				"1630578",
				null,
				"Alperen Sengun",
				[],
				"HOU",
				"28",
				"C",
				"PF",
				"NBA2K",
				24,
				210.82,
				110.22294591,
				"./player-portraits/nba-1630578.png",
				"2026-27",
				{
					"base": {
						"FGA": 15.6,
						"FG3A": 1.8,
						"GP": 72,
						"MIN": 33.3,
						"STL": 1.2,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .259 }
				},
				[
					[
						86,
						88,
						71,
						64,
						71,
						74,
						74,
						82
					],
					90,
					92,
					91,
					"nba-official-1630578-2026-09-23",
					0
				]
			],
			[
				"nba:1630579",
				"1630579",
				null,
				"Jericho Sims",
				[],
				"MIL",
				"00",
				"PF",
				"C",
				"NBA2K",
				27,
				208.28,
				113.3980925,
				"./player-portraits/nba-1630579.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.8,
						"FG3A": 0,
						"GP": 67,
						"MIN": 19.7,
						"STL": .3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .095 }
				},
				[
					[
						54,
						73,
						33,
						43,
						60,
						53,
						81,
						50
					],
					72,
					72,
					80,
					"nba-official-1630579-2026-09-23",
					0
				]
			],
			[
				"nba:1630581",
				"1630581",
				null,
				"Josh Giddey",
				[],
				"CHI",
				"3",
				"PG",
				"SF",
				"NBA2K",
				23,
				200.66,
				97.06876718000001,
				"./player-portraits/nba-1630581.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.3,
						"FG3A": 5.2,
						"GP": 54,
						"MIN": 32.1,
						"STL": 1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .238 }
				},
				[
					[
						67,
						69,
						88,
						52,
						54,
						57,
						78,
						70
					],
					81,
					84,
					85,
					"nba-official-1630581-2026-09-23",
					0
				]
			],
			[
				"nba:1630583",
				"1630583",
				null,
				"Santi Aldama",
				[],
				"DAL",
				"34",
				"PF",
				"C",
				"NBA2K",
				25,
				213.36,
				97.52235955,
				"./player-portraits/nba-1630583.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.1,
						"FG3A": 4.7,
						"GP": 43,
						"MIN": 27.9,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .191 }
				},
				[
					[
						80,
						77,
						66,
						62,
						68,
						70,
						68,
						72
					],
					78,
					79,
					77,
					"nba-official-1630583-2026-09-23",
					0
				]
			],
			[
				"nba:1630590",
				"1630590",
				null,
				"Scotty Pippen Jr.",
				[],
				"MEM",
				"1",
				"SG",
				"PG",
				"NBA2K",
				25,
				187.96,
				77.1107029,
				"./player-portraits/nba-1630590.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.6,
						"FG3A": 3.2,
						"GP": 10,
						"MIN": 21.2,
						"STL": 1.9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .255 }
				},
				[
					[
						77,
						59,
						84,
						65,
						46,
						42,
						74,
						66
					],
					76,
					77,
					61,
					"nba-official-1630590-2026-09-23",
					0
				]
			],
			[
				"nba:1630591",
				"1630591",
				null,
				"Jalen Suggs",
				[],
				"ORL",
				"4",
				"PG",
				"SG",
				"NBA2K",
				25,
				195.58,
				92.98643585,
				"./player-portraits/nba-1630591.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.4,
						"FG3A": 6.3,
						"GP": 57,
						"MIN": 27.6,
						"STL": 1.8,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .22 }
				},
				[
					[
						73,
						69,
						78,
						88,
						66,
						52,
						84,
						71
					],
					80,
					81,
					79,
					"nba-official-1630591-2026-09-23",
					0
				]
			],
			[
				"nba:1630592",
				"1630592",
				null,
				"Jalen Wilson",
				[],
				"ATL",
				"22",
				"PF",
				"SF",
				"NBA2K",
				25,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1630592.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 2.8,
						"GP": 54,
						"MIN": 15.9,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						76,
						66,
						62,
						50,
						40,
						50,
						77,
						58
					],
					71,
					72,
					89,
					"nba-official-1630592-2026-09-23",
					0
				]
			],
			[
				"nba:1630595",
				"1630595",
				null,
				"Cade Cunningham",
				[],
				"DET",
				"2",
				"PG",
				"SG",
				"NBA2K",
				24,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1630595.png",
				"2026-27",
				{
					"base": {
						"FGA": 18.6,
						"FG3A": 5.7,
						"GP": 64,
						"MIN": 33.9,
						"STL": 1.4,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .296 }
				},
				[
					[
						91,
						81,
						91,
						77,
						69,
						52,
						84,
						86
					],
					95,
					97,
					85,
					"nba-official-1630595-2026-09-23",
					0
				]
			],
			[
				"nba:1630596",
				"1630596",
				null,
				"Evan Mobley",
				[],
				"CLE",
				"4",
				"PF",
				"C",
				"NBA2K",
				25,
				210.82,
				97.52235955,
				"./player-portraits/nba-1630596.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.2,
						"FG3A": 3.2,
						"GP": 65,
						"MIN": 31.9,
						"STL": .7,
						"BLK": 1.7
					},
					"advanced": { "USG_PCT": .221 }
				},
				[
					[
						78,
						83,
						66,
						76,
						88,
						71,
						80,
						83
					],
					87,
					88,
					88,
					"nba-official-1630596-2026-09-23",
					0
				]
			],
			[
				"nba:1630598",
				"1630598",
				null,
				"Aaron Wiggins",
				[],
				"ATL",
				"21",
				"SG",
				"SF",
				"NBA2K",
				27,
				195.58,
				86.1825503,
				"./player-portraits/nba-1630598.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.2,
						"FG3A": 4.2,
						"GP": 65,
						"MIN": 21.8,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .194 }
				},
				[
					[
						83,
						66,
						68,
						55,
						51,
						52,
						73,
						66
					],
					78,
					78,
					81,
					"nba-official-1630598-2026-09-23",
					0
				]
			],
			[
				"nba:1630611",
				"1630611",
				null,
				"Gui Santos",
				[],
				"GSW",
				"15",
				"SF",
				"PF",
				"NBA2K",
				24,
				200.66,
				83.91458845000001,
				"./player-portraits/nba-1630611.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.8,
						"FG3A": 3.3,
						"GP": 68,
						"MIN": 20.5,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						71,
						68,
						68,
						58,
						63,
						65,
						71,
						64
					],
					74,
					76,
					86,
					"nba-official-1630611-2026-09-23",
					2
				]
			],
			[
				"nba:1630619",
				"1630619",
				null,
				"Moussa Cisse",
				[],
				"DAL",
				"30",
				"C",
				null,
				"NBA2K",
				24,
				210.82,
				99.79032140000001,
				"./player-portraits/nba-1630619.png",
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 0,
						"GP": 38,
						"MIN": 13.9,
						"STL": .5,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						39,
						67,
						38,
						49,
						79,
						87,
						71,
						48
					],
					71,
					73,
					85,
					"nba-official-1630619-2026-09-23",
					0
				]
			],
			[
				"nba:1630631",
				"1630631",
				null,
				"Jose Alvarado",
				[],
				"NYK",
				"5",
				"PG",
				"SG",
				"NBA2K",
				28,
				182.88,
				81.19303423000001,
				"./player-portraits/nba-1630631.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": 4.2,
						"GP": 69,
						"MIN": 19.9,
						"STL": 1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						73,
						50,
						72,
						85,
						50,
						47,
						74,
						75
					],
					76,
					76,
					78,
					"nba-official-1630631-2026-09-23",
					0
				]
			],
			[
				"nba:1630643",
				"1630643",
				null,
				"Jay Huff",
				[],
				"IND",
				"32",
				"C",
				null,
				"NBA2K",
				29,
				215.9,
				108.8621688,
				"./player-portraits/nba-1630643.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.5,
						"FG3A": 4.5,
						"GP": 82,
						"MIN": 21,
						"STL": .5,
						"BLK": 1.9
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						80,
						73,
						45,
						48,
						79,
						60,
						64,
						71
					],
					76,
					76,
					81,
					"nba-official-1630643-2026-09-23",
					0
				]
			],
			[
				"nba:1630658",
				"1630658",
				null,
				"Colin Castleton",
				[],
				"ORL",
				"14",
				"PF",
				"C",
				"NBA2K",
				26,
				208.28,
				113.3980925,
				"./player-portraits/nba-1630658.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.3,
						"FG3A": 0,
						"GP": 4,
						"MIN": 5.3,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .14 }
				},
				[
					[
						66,
						68,
						49,
						42,
						62,
						73,
						66,
						54
					],
					70,
					70,
					82,
					"nba-official-1630658-2026-09-23",
					0
				]
			],
			[
				"nba:1630692",
				"1630692",
				null,
				"Jordan Goodwin",
				[],
				"PHX",
				"23",
				"SF",
				"SG",
				"NBA2K",
				27,
				190.5,
				97.52235955,
				"./player-portraits/nba-1630692.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": 4.3,
						"GP": 70,
						"MIN": 22.5,
						"STL": 1.5,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						77,
						55,
						76,
						80,
						58,
						63,
						75,
						76
					],
					77,
					77,
					81,
					"nba-official-1630692-2026-09-23",
					0
				]
			],
			[
				"nba:1630695",
				"1630695",
				null,
				"Micah Potter",
				[],
				"POR",
				"11",
				"PF",
				"C",
				"NBA2K",
				28,
				205.74,
				112.49090776,
				"./player-portraits/nba-1630695.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.2,
						"FG3A": 3.6,
						"GP": 47,
						"MIN": 19.3,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .174 }
				},
				[
					[
						79,
						70,
						46,
						44,
						58,
						69,
						62,
						62
					],
					72,
					72,
					80,
					"nba-official-1630695-2026-09-23",
					0
				]
			],
			[
				"nba:1630696",
				"1630696",
				null,
				"Dru Smith",
				[],
				"MIA",
				"12",
				"PG",
				"SG",
				"NBA2K",
				28,
				187.96,
				92.07925111,
				"./player-portraits/nba-1630696.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.6,
						"FG3A": 1.8,
						"GP": 70,
						"MIN": 16.3,
						"STL": 1.4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						76,
						59,
						76,
						76,
						54,
						51,
						68,
						73
					],
					73,
					73,
					72,
					"nba-official-1630696-2026-09-23",
					0
				]
			],
			[
				"nba:1630700",
				"1630700",
				null,
				"Dyson Daniels",
				[],
				"ATL",
				"5",
				"SF",
				"PG",
				"NBA2K",
				23,
				200.66,
				90.26488163,
				"./player-portraits/nba-1630700.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.2,
						"FG3A": 1.5,
						"GP": 76,
						"MIN": 33.2,
						"STL": 2,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .157 }
				},
				[
					[
						59,
						67,
						77,
						94,
						69,
						68,
						82,
						73
					],
					83,
					86,
					92,
					"nba-official-1630700-2026-09-23",
					0
				]
			],
			[
				"nba:1630702",
				"1630702",
				null,
				"Jaden Hardy",
				[],
				"LAL",
				"7",
				"SG",
				"PG",
				"NBA2K",
				24,
				190.5,
				89.81128926000001,
				"./player-portraits/nba-1630702.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.5,
						"FG3A": 4.6,
						"GP": 57,
						"MIN": 15.8,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .239 }
				},
				[
					[
						78,
						66,
						71,
						49,
						41,
						42,
						77,
						58
					],
					73,
					75,
					86,
					"nba-official-1630702-2026-09-23",
					0
				]
			],
			[
				"nba:1630703",
				"1630703",
				null,
				"Scoot Henderson",
				[],
				"POR",
				"00",
				"PG",
				"SG",
				"NBA2K",
				22,
				190.5,
				93.89362059,
				"./player-portraits/nba-1630703.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.4,
						"FG3A": 5.4,
						"GP": 30,
						"MIN": 24.9,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .246 }
				},
				[
					[
						71,
						65,
						75,
						58,
						46,
						39,
						83,
						62
					],
					75,
					79,
					68,
					"nba-official-1630703-2026-09-23",
					0
				]
			],
			[
				"nba:1631094",
				"1631094",
				null,
				"Paolo Banchero",
				[],
				"ORL",
				"5",
				"PF",
				null,
				"NBA2K",
				23,
				208.28,
				113.3980925,
				"./player-portraits/nba-1631094.png",
				"2026-27",
				{
					"base": {
						"FGA": 16,
						"FG3A": 3.8,
						"GP": 72,
						"MIN": 34.7,
						"STL": .7,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .274 }
				},
				[
					[
						81,
						85,
						76,
						57,
						63,
						69,
						82,
						69
					],
					87,
					90,
					90,
					"nba-official-1631094-2026-09-23",
					0
				]
			],
			[
				"nba:1631095",
				"1631095",
				null,
				"Jabari Smith Jr.",
				[],
				"HOU",
				"10",
				"PF",
				"SF",
				"NBA2K",
				23,
				210.82,
				99.79032140000001,
				"./player-portraits/nba-1631095.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.7,
						"FG3A": 6.3,
						"GP": 77,
						"MIN": 35.1,
						"STL": .7,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .179 }
				},
				[
					[
						82,
						80,
						64,
						60,
						67,
						60,
						78,
						66
					],
					81,
					84,
					93,
					"nba-official-1631095-2026-09-23",
					0
				]
			],
			[
				"nba:1631096",
				"1631096",
				null,
				"Chet Holmgren",
				[],
				"OKC",
				"7",
				"PF",
				"C",
				"NBA2K",
				24,
				215.9,
				94.34721296000001,
				"./player-portraits/nba-1631096.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.3,
						"FG3A": 3.5,
						"GP": 69,
						"MIN": 28.9,
						"STL": .6,
						"BLK": 1.9
					},
					"advanced": { "USG_PCT": .214 }
				},
				[
					[
						82,
						82,
						59,
						78,
						87,
						77,
						75,
						78
					],
					86,
					88,
					87,
					"nba-official-1631096-2026-09-23",
					0
				]
			],
			[
				"nba:1631097",
				"1631097",
				null,
				"Bennedict Mathurin",
				[],
				"NOP",
				"9",
				"SG",
				"SF",
				"NBA2K",
				24,
				195.58,
				95.2543977,
				"./player-portraits/nba-1631097.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.5,
						"FG3A": 4.4,
						"GP": 54,
						"MIN": 30,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .246 }
				},
				[
					[
						71,
						66,
						73,
						59,
						49,
						47,
						81,
						65
					],
					75,
					77,
					85,
					"nba-official-1631097-2026-09-23",
					0
				]
			],
			[
				"nba:1631099",
				"1631099",
				null,
				"Keegan Murray",
				[],
				"SAC",
				"13",
				"PF",
				"SF",
				"NBA2K",
				26,
				203.2,
				102.05828325,
				"./player-portraits/nba-1631099.png",
				"2026-27",
				{
					"base": {
						"FGA": 13,
						"FG3A": 4.9,
						"GP": 23,
						"MIN": 34.5,
						"STL": 1,
						"BLK": 1.6
					},
					"advanced": { "USG_PCT": .182 }
				},
				[
					[
						74,
						76,
						63,
						71,
						69,
						45,
						78,
						67
					],
					77,
					77,
					76,
					"nba-official-1631099-2026-09-23",
					2
				]
			],
			[
				"nba:1631101",
				"1631101",
				null,
				"Shaedon Sharpe",
				[],
				"POR",
				"17",
				"SG",
				"PG",
				"NBA2K",
				23,
				195.58,
				95.2543977,
				"./player-portraits/nba-1631101.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.4,
						"FG3A": 6.1,
						"GP": 50,
						"MIN": 29.4,
						"STL": 1.4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .293 }
				},
				[
					[
						78,
						67,
						73,
						67,
						48,
						53,
						84,
						65
					],
					81,
					84,
					81,
					"nba-official-1631101-2026-09-23",
					0
				]
			],
			[
				"nba:1631103",
				"1631103",
				null,
				"Malaki Branham",
				[],
				"ORL",
				"12",
				"SG",
				"PG",
				"NBA2K",
				23,
				193.04,
				81.6466266,
				"./player-portraits/nba-1631103.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1.3,
						"GP": 28,
						"MIN": 9.8,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						74,
						67,
						64,
						54,
						47,
						55,
						76,
						57
					],
					70,
					73,
					85,
					"nba-official-1631103-2026-09-23",
					2
				]
			],
			[
				"nba:1631105",
				"1631105",
				null,
				"Jalen Duren",
				[],
				"DET",
				"0",
				"C",
				null,
				"NBA2K",
				22,
				208.28,
				113.3980925,
				"./player-portraits/nba-1631105.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.5,
						"FG3A": 0,
						"GP": 70,
						"MIN": 28.2,
						"STL": .8,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .231 }
				},
				[
					[
						61,
						86,
						55,
						68,
						85,
						93,
						81,
						72
					],
					85,
					89,
					89,
					"nba-official-1631105-2026-09-23",
					2
				]
			],
			[
				"nba:1631106",
				"1631106",
				null,
				"Tari Eason",
				[],
				"HOU",
				"17",
				"PF",
				"SF",
				"NBA2K",
				25,
				203.2,
				97.52235955,
				"./player-portraits/nba-1631106.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.7,
						"FG3A": 4.3,
						"GP": 60,
						"MIN": 25.8,
						"STL": 1.2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						65,
						66,
						55,
						78,
						78,
						70,
						81,
						66
					],
					79,
					80,
					79,
					"nba-official-1631106-2026-09-23",
					0
				]
			],
			[
				"nba:1631107",
				"1631107",
				null,
				"Nikola Jović",
				[],
				"MIA",
				"5",
				"SF",
				"PF",
				"NBA2K",
				23,
				208.28,
				92.98643585,
				"./player-portraits/nba-1631107.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 3.6,
						"GP": 47,
						"MIN": 17.2,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .203 }
				},
				[
					[
						69,
						63,
						68,
						55,
						57,
						58,
						71,
						60
					],
					73,
					76,
					79,
					"nba-official-1631107-2026-09-23",
					0
				]
			],
			[
				"nba:1631108",
				"1631108",
				null,
				"Max Christie",
				[],
				"DAL",
				"0",
				"SG",
				"SF",
				"NBA2K",
				23,
				195.58,
				86.1825503,
				"./player-portraits/nba-1631108.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.4,
						"FG3A": 5.8,
						"GP": 77,
						"MIN": 29.1,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						78,
						61,
						65,
						69,
						56,
						44,
						83,
						72
					],
					74,
					77,
					91,
					"nba-official-1631108-2026-09-23",
					0
				]
			],
			[
				"nba:1631109",
				"1631109",
				null,
				"Mark Williams",
				[],
				"PHX",
				"15",
				"C",
				null,
				"NBA2K",
				24,
				215.9,
				108.8621688,
				"./player-portraits/nba-1631109.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.3,
						"FG3A": 0,
						"GP": 60,
						"MIN": 23.6,
						"STL": .9,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						62,
						76,
						42,
						54,
						75,
						86,
						74,
						68
					],
					78,
					80,
					75,
					"nba-official-1631109-2026-09-23",
					0
				]
			],
			[
				"nba:1631110",
				"1631110",
				null,
				"Jeremy Sochan",
				[],
				"POR",
				"20",
				"PF",
				"C",
				"NBA2K",
				23,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-1631110.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": 1,
						"GP": 44,
						"MIN": 10.6,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .141 }
				},
				[
					[
						60,
						72,
						73,
						64,
						62,
						64,
						75,
						63
					],
					71,
					74,
					82,
					"nba-official-1631110-2026-09-23",
					0
				]
			],
			[
				"nba:1631114",
				"1631114",
				null,
				"Jalen Williams",
				[],
				"OKC",
				"8",
				"SG",
				"SF",
				"MANUAL_OVERRIDE",
				25,
				195.58,
				95.70799007000001,
				"./player-portraits/nba-1631114.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.5,
						"FG3A": 2.3,
						"GP": 33,
						"MIN": 28.4,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .252 }
				},
				[
					[
						76,
						73,
						80,
						84,
						76,
						54,
						86,
						78
					],
					85,
					86,
					78,
					"nba-official-1631114-2026-09-23",
					0
				]
			],
			[
				"nba:1631117",
				"1631117",
				null,
				"Walker Kessler",
				[],
				"LAL",
				"14",
				"C",
				null,
				"NBA2K",
				25,
				218.44,
				111.13013065000001,
				"./player-portraits/nba-1631117.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.4,
						"FG3A": 1.6,
						"GP": 5,
						"MIN": 30.8,
						"STL": 1.4,
						"BLK": 1.8
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						76,
						79,
						42,
						67,
						87,
						88,
						66,
						73
					],
					84,
					85,
					64,
					"nba-official-1631117-2026-09-23",
					0
				]
			],
			[
				"nba:1631119",
				"1631119",
				null,
				"Jaylin Williams",
				[],
				"OKC",
				"6",
				"PF",
				"C",
				"NBA2K",
				24,
				205.74,
				108.8621688,
				"./player-portraits/nba-1631119.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 3.9,
						"GP": 65,
						"MIN": 19.7,
						"STL": .5,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						76,
						75,
						62,
						53,
						68,
						70,
						66,
						65
					],
					76,
					78,
					81,
					"nba-official-1631119-2026-09-23",
					0
				]
			],
			[
				"nba:1631120",
				"1631120",
				null,
				"JD Davison",
				[],
				"ORL",
				"4",
				"PG",
				"SG",
				"NBA2K",
				23,
				185.42000000000002,
				88.45051215000001,
				"./player-portraits/nba-1631120.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1.1,
						"GP": 28,
						"MIN": 7.8,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						66,
						57,
						78,
						57,
						45,
						48,
						75,
						56
					],
					69,
					72,
					82,
					"nba-official-1631120-2026-09-23",
					2
				]
			],
			[
				"nba:1631121",
				"1631121",
				null,
				"Bryce McGowens",
				[],
				"NOP",
				"11",
				"SF",
				"SG",
				"NBA2K",
				23,
				198.12,
				86.1825503,
				"./player-portraits/nba-1631121.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.6,
						"FG3A": 2.2,
						"GP": 42,
						"MIN": 21,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						79,
						64,
						58,
						60,
						48,
						42,
						73,
						63
					],
					73,
					76,
					81,
					"nba-official-1631121-2026-09-23",
					2
				]
			],
			[
				"nba:1631123",
				"1631123",
				null,
				"Jamaree Bouyea",
				[],
				"PHX",
				"17",
				"PG",
				null,
				"NBA2K",
				27,
				187.96,
				81.6466266,
				"./player-portraits/nba-1631123.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 1.7,
						"GP": 46,
						"MIN": 14,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .184 }
				},
				[
					[
						72,
						55,
						74,
						66,
						53,
						48,
						75,
						65
					],
					71,
					71,
					73,
					"nba-official-1631123-2026-09-23",
					2
				]
			],
			[
				"nba:1631124",
				"1631124",
				null,
				"Julian Strawther",
				[],
				"DEN",
				"3",
				"SF",
				"SG",
				"NBA2K",
				24,
				198.12,
				92.98643585,
				"./player-portraits/nba-1631124.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.6,
						"FG3A": 2.6,
						"GP": 57,
						"MIN": 15.1,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .187 }
				},
				[
					[
						76,
						65,
						62,
						65,
						51,
						49,
						69,
						67
					],
					75,
					77,
					80,
					"nba-official-1631124-2026-09-23",
					0
				]
			],
			[
				"nba:1631126",
				"1631126",
				null,
				"Caleb Love",
				[],
				"PHI",
				"2",
				"PG",
				"SG",
				"NBA2K",
				24,
				190.5,
				96.16158244,
				"./player-portraits/nba-1631126.png",
				"2026-27",
				{
					"base": {
						"FGA": 10,
						"FG3A": 6,
						"GP": 49,
						"MIN": 20.7,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .228 }
				},
				[
					[
						77,
						55,
						76,
						54,
						41,
						46,
						73,
						61
					],
					73,
					75,
					88,
					"nba-official-1631126-2026-09-23",
					0
				]
			],
			[
				"nba:1631127",
				"1631127",
				null,
				"Harrison Ingram",
				[],
				"UTA",
				"55",
				"SF",
				"SG",
				"NBA2K",
				23,
				195.58,
				104.32624510000001,
				"./player-portraits/nba-1631127.png",
				"2026-27",
				{
					"base": {
						"FGA": .9,
						"FG3A": .1,
						"GP": 7,
						"MIN": 3.7,
						"STL": 0,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .104 }
				},
				[
					[
						63,
						66,
						63,
						59,
						56,
						60,
						78,
						55
					],
					69,
					72,
					83,
					"nba-official-1631127-2026-09-23",
					0
				]
			],
			[
				"nba:1631128",
				"1631128",
				null,
				"Christian Braun",
				[],
				"DEN",
				"0",
				"SG",
				"SF",
				"NBA2K",
				25,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1631128.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.8,
						"FG3A": 3.3,
						"GP": 44,
						"MIN": 31.8,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						76,
						68,
						66,
						81,
						55,
						48,
						83,
						75
					],
					79,
					80,
					83,
					"nba-official-1631128-2026-09-23",
					2
				]
			],
			[
				"nba:1631131",
				"1631131",
				null,
				"Oscar Tshiebwe",
				[],
				"HOU",
				"34",
				"C",
				"PF",
				"NBA2K",
				26,
				203.2,
				115.66605435000001,
				"./player-portraits/nba-1631131.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 0,
						"GP": 27,
						"MIN": 16.6,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						53,
						73,
						43,
						51,
						62,
						86,
						76,
						49
					],
					71,
					71,
					79,
					"nba-official-1631131-2026-09-23",
					2
				]
			],
			[
				"nba:1631132",
				"1631132",
				null,
				"Christian Koloko",
				[],
				"NOP",
				"35",
				"C",
				null,
				"NBA2K",
				26,
				210.82,
				102.05828325,
				"./player-portraits/nba-1631132.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.7,
						"FG3A": .3,
						"GP": 27,
						"MIN": 13.2,
						"STL": .5,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .109 }
				},
				[
					[
						48,
						63,
						41,
						54,
						78,
						62,
						74,
						60
					],
					71,
					71,
					83,
					"nba-official-1631132-2026-09-23",
					2
				]
			],
			[
				"nba:1631133",
				"1631133",
				null,
				"Jabari Walker",
				[],
				"PHI",
				"33",
				"PF",
				"C",
				"NBA2K",
				24,
				200.66,
				107.50139169,
				"./player-portraits/nba-1631133.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1.5,
						"GP": 64,
						"MIN": 11.9,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						73,
						69,
						54,
						56,
						60,
						84,
						76,
						63
					],
					76,
					78,
					85,
					"nba-official-1631133-2026-09-23",
					0
				]
			],
			[
				"nba:1631157",
				"1631157",
				null,
				"Ryan Rollins",
				[],
				"MIL",
				"13",
				"PG",
				"SG",
				"NBA2K",
				24,
				190.5,
				81.6466266,
				"./player-portraits/nba-1631157.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.9,
						"FG3A": 6.1,
						"GP": 74,
						"MIN": 32.1,
						"STL": 1.5,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .236 }
				},
				[
					[
						79,
						63,
						79,
						61,
						51,
						61,
						78,
						71
					],
					79,
					81,
					84,
					"nba-official-1631157-2026-09-23",
					0
				]
			],
			[
				"nba:1631159",
				"1631159",
				null,
				"Leonard Miller",
				[],
				"CHI",
				"11",
				"PF",
				"C",
				"NBA2K",
				22,
				208.28,
				99.79032140000001,
				"./player-portraits/nba-1631159.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 2.2,
						"GP": 46,
						"MIN": 15.6,
						"STL": .4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .176 }
				},
				[
					[
						73,
						76,
						56,
						54,
						55,
						70,
						76,
						58
					],
					74,
					78,
					85,
					"nba-official-1631159-2026-09-23",
					0
				]
			],
			[
				"nba:1631165",
				"1631165",
				null,
				"Keon Ellis",
				[],
				"BKN",
				"14",
				"SG",
				"SF",
				"NBA2K",
				26,
				193.04,
				79.37866475,
				"./player-portraits/nba-1631165.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.3,
						"FG3A": 3.5,
						"GP": 72,
						"MIN": 20.5,
						"STL": 1.2,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .129 }
				},
				[
					[
						67,
						61,
						66,
						84,
						71,
						41,
						78,
						67
					],
					75,
					75,
					88,
					"nba-official-1631165-2026-09-23",
					0
				]
			],
			[
				"nba:1631169",
				"1631169",
				null,
				"Josh Minott",
				[],
				"BKN",
				"00",
				"PF",
				"C",
				"NBA2K",
				23,
				203.2,
				92.98643585,
				"./player-portraits/nba-1631169.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 3.1,
						"GP": 49,
						"MIN": 17,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						77,
						70,
						59,
						71,
						63,
						61,
						77,
						64
					],
					74,
					77,
					82,
					"nba-official-1631169-2026-09-23",
					0
				]
			],
			[
				"nba:1631170",
				"1631170",
				null,
				"Jaime Jaquez Jr.",
				[],
				"MIL",
				"24",
				"PF",
				"SF",
				"NBA2K",
				25,
				198.12,
				102.05828325,
				"./player-portraits/nba-1631170.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.2,
						"FG3A": 2.4,
						"GP": 75,
						"MIN": 28.3,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .216 }
				},
				[
					[
						79,
						77,
						71,
						66,
						61,
						60,
						80,
						76
					],
					81,
					82,
					91,
					"nba-official-1631170-2026-09-23",
					0
				]
			],
			[
				"nba:1631172",
				"1631172",
				null,
				"Ousmane Dieng",
				[],
				"MIL",
				"21",
				"PF",
				"SF",
				"NBA2K",
				23,
				205.74,
				83.91458845000001,
				"./player-portraits/nba-1631172.png",
				"2026-27",
				{
					"base": {
						"FGA": 7,
						"FG3A": 3.2,
						"GP": 57,
						"MIN": 19.3,
						"STL": .4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .192 }
				},
				[
					[
						75,
						62,
						69,
						56,
						60,
						41,
						78,
						63
					],
					73,
					76,
					81,
					"nba-official-1631172-2026-09-23",
					0
				]
			],
			[
				"nba:1631199",
				"1631199",
				null,
				"Ron Harper Jr.",
				[],
				"BOS",
				"13",
				"SF",
				"PF",
				"NBA2K",
				26,
				195.58,
				105.68702221000001,
				"./player-portraits/nba-1631199.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 2.8,
						"GP": 29,
						"MIN": 10.9,
						"STL": .3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .158 }
				},
				[
					[
						74,
						58,
						61,
						55,
						49,
						51,
						68,
						64
					],
					71,
					71,
					83,
					"nba-official-1631199-2026-09-23",
					0
				]
			],
			[
				"nba:1631200",
				"1631200",
				null,
				"Kris Murray",
				[],
				"MEM",
				"24",
				"SF",
				"PF",
				"NBA2K",
				26,
				203.2,
				98.88313666,
				"./player-portraits/nba-1631200.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.8,
						"FG3A": 2.1,
						"GP": 57,
						"MIN": 23.4,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .103 }
				},
				[
					[
						71,
						68,
						59,
						61,
						59,
						51,
						74,
						62
					],
					73,
					73,
					83,
					"nba-official-1631200-2026-09-23",
					0
				]
			],
			[
				"nba:1631204",
				"1631204",
				null,
				"Marcus Sasser",
				[],
				"DAL",
				"8",
				"PG",
				null,
				"NBA2K",
				26,
				185.42000000000002,
				88.45051215000001,
				"./player-portraits/nba-1631204.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.7,
						"FG3A": 2.8,
						"GP": 38,
						"MIN": 12,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .197 }
				},
				[
					[
						71,
						55,
						75,
						69,
						47,
						37,
						75,
						68
					],
					73,
					73,
					79,
					"nba-official-1631204-2026-09-23",
					0
				]
			],
			[
				"nba:1631207",
				"1631207",
				null,
				"Dalen Terry",
				[],
				"GSW",
				"21",
				"SG",
				"SF",
				"NBA2K",
				24,
				198.12,
				95.2543977,
				"./player-portraits/nba-1631207.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.2,
						"FG3A": 1.4,
						"GP": 48,
						"MIN": 11.5,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .139 }
				},
				[
					[
						68,
						59,
						75,
						70,
						58,
						53,
						75,
						66
					],
					71,
					73,
					83,
					"nba-official-1631207-2026-09-23",
					2
				]
			],
			[
				"nba:1631212",
				"1631212",
				null,
				"Peyton Watson",
				[],
				"CLE",
				"8",
				"SF",
				"PF",
				"NBA2K",
				24,
				203.2,
				90.718474,
				"./player-portraits/nba-1631212.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.8,
						"FG3A": 3.6,
						"GP": 54,
						"MIN": 29.6,
						"STL": .9,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .204 }
				},
				[
					[
						76,
						63,
						63,
						71,
						79,
						53,
						79,
						70
					],
					78,
					80,
					78,
					"nba-official-1631212-2026-09-23",
					0
				]
			],
			[
				"nba:1631215",
				"1631215",
				null,
				"Khalifa Diop",
				[],
				"CLE",
				"18",
				"C",
				null,
				"NBA2K",
				24,
				210.82,
				104.77983747,
				"./player-portraits/nba-1631215.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						51,
						67,
						42,
						51,
						63,
						67,
						71,
						50
					],
					68,
					70,
					80,
					"nba-official-1631215-2026-09-23",
					0
				]
			],
			[
				"nba:1631216",
				"1631216",
				null,
				"Caleb Houstan",
				[],
				"NOP",
				"33",
				"SF",
				"SG",
				"NBA2K",
				23,
				203.2,
				92.98643585,
				"./player-portraits/nba-1631216.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.4,
						"FG3A": 1.2,
						"GP": 18,
						"MIN": 4.2,
						"STL": .1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						71,
						48,
						61,
						70,
						54,
						41,
						72,
						64
					],
					70,
					73,
					85,
					"nba-official-1631216-2026-09-23",
					2
				]
			],
			[
				"nba:1631217",
				"1631217",
				null,
				"Moussa Diabaté",
				[],
				"CHA",
				"14",
				"C",
				null,
				"NBA2K",
				24,
				208.28,
				95.2543977,
				"./player-portraits/nba-1631217.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 0,
						"GP": 73,
						"MIN": 26,
						"STL": .8,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .112 }
				},
				[
					[
						69,
						74,
						47,
						52,
						68,
						78,
						78,
						60
					],
					79,
					81,
					85,
					"nba-official-1631217-2026-09-23",
					0
				]
			],
			[
				"nba:1631218",
				"1631218",
				null,
				"Trayce Jackson-Davis",
				[],
				"TOR",
				"32",
				"C",
				null,
				"NBA2K",
				26,
				205.74,
				111.13013065000001,
				"./player-portraits/nba-1631218.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 0,
						"GP": 53,
						"MIN": 9.4,
						"STL": .3,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						53,
						73,
						62,
						53,
						66,
						77,
						80,
						51
					],
					72,
					72,
					86,
					"nba-official-1631218-2026-09-23",
					0
				]
			],
			[
				"nba:1631219",
				"1631219",
				null,
				"John Butler Jr.",
				[],
				"MIL",
				"19",
				"SF",
				null,
				"INFERRED",
				23,
				213.36,
				99.79032140000001,
				"./player-portraits/nba-1631219.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						63,
						63,
						61,
						62,
						60,
						62,
						61,
						61
					],
					62,
					65,
					75,
					"nba-official-1631219-2026-09-23",
					1
				]
			],
			[
				"nba:1631221",
				"1631221",
				null,
				"Collin Gillespie",
				[],
				"PHX",
				"12",
				"PG",
				null,
				"NBA2K",
				27,
				185.42000000000002,
				88.45051215000001,
				"./player-portraits/nba-1631221.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.5,
						"FG3A": 7.2,
						"GP": 80,
						"MIN": 28.5,
						"STL": 1.2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						83,
						62,
						80,
						65,
						42,
						43,
						75,
						71
					],
					78,
					78,
					83,
					"nba-official-1631221-2026-09-23",
					0
				]
			],
			[
				"nba:1631222",
				"1631222",
				null,
				"Jake LaRavia",
				[],
				"LAL",
				"12",
				"PF",
				"SF",
				"NBA2K",
				24,
				200.66,
				106.59420695,
				"./player-portraits/nba-1631222.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.4,
						"FG3A": 3,
						"GP": 82,
						"MIN": 25.1,
						"STL": 1.3,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .138 }
				},
				[
					[
						73,
						74,
						63,
						76,
						75,
						54,
						73,
						73
					],
					77,
					79,
					85,
					"nba-official-1631222-2026-09-23",
					0
				]
			],
			[
				"nba:1631230",
				"1631230",
				null,
				"Dominick Barlow",
				[],
				"PHI",
				"25",
				"PF",
				"C",
				"NBA2K",
				23,
				205.74,
				101.60469088,
				"./player-portraits/nba-1631230.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.6,
						"FG3A": 1.2,
						"GP": 71,
						"MIN": 23.8,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .125 }
				},
				[
					[
						67,
						75,
						55,
						53,
						61,
						61,
						74,
						61
					],
					74,
					77,
					85,
					"nba-official-1631230-2026-09-23",
					0
				]
			],
			[
				"nba:1631243",
				"1631243",
				null,
				"Mouhamed Gueye",
				[],
				"ATL",
				"18",
				"PF",
				"C",
				"NBA2K",
				23,
				210.82,
				95.2543977,
				"./player-portraits/nba-1631243.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 1.7,
						"GP": 77,
						"MIN": 15.3,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .12 }
				},
				[
					[
						66,
						67,
						55,
						54,
						60,
						67,
						74,
						59
					],
					72,
					75,
					80,
					"nba-official-1631243-2026-09-23",
					0
				]
			],
			[
				"nba:1631245",
				"1631245",
				null,
				"Quenton Jackson",
				[],
				"IND",
				"29",
				"PG",
				"SG",
				"NBA2K",
				28,
				193.04,
				78.47148001000001,
				"./player-portraits/nba-1631245.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 2.4,
						"GP": 49,
						"MIN": 18.3,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .2 }
				},
				[
					[
						76,
						64,
						76,
						74,
						53,
						56,
						77,
						73
					],
					75,
					75,
					71,
					"nba-official-1631245-2026-09-23",
					0
				]
			],
			[
				"nba:1631248",
				"1631248",
				null,
				"Baylor Scheierman",
				[],
				"BOS",
				"55",
				"SG",
				"SF",
				"NBA2K",
				25,
				198.12,
				92.98643585,
				"./player-portraits/nba-1631248.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": 3.2,
						"GP": 77,
						"MIN": 18.6,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .117 }
				},
				[
					[
						85,
						62,
						66,
						56,
						46,
						61,
						73,
						64
					],
					76,
					77,
					89,
					"nba-official-1631248-2026-09-23",
					0
				]
			],
			[
				"nba:1631250",
				"1631250",
				null,
				"Pete Nance",
				[],
				"MIL",
				"35",
				"C",
				"PF",
				"NBA2K",
				26,
				205.74,
				102.05828325,
				"./player-portraits/nba-1631250.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.1,
						"FG3A": 2.5,
						"GP": 47,
						"MIN": 15.7,
						"STL": .3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .132 }
				},
				[
					[
						76,
						73,
						47,
						47,
						58,
						58,
						71,
						58
					],
					71,
					71,
					84,
					"nba-official-1631250-2026-09-23",
					0
				]
			],
			[
				"nba:1631255",
				"1631255",
				null,
				"Karlo Matković",
				[],
				"NOP",
				"17",
				"C",
				"PF",
				"NBA2K",
				25,
				208.28,
				104.77983747,
				"./player-portraits/nba-1631255.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 1.5,
						"GP": 62,
						"MIN": 14.7,
						"STL": .4,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .128 }
				},
				[
					[
						78,
						76,
						49,
						47,
						69,
						65,
						67,
						64
					],
					76,
					77,
					80,
					"nba-official-1631255-2026-09-23",
					0
				]
			],
			[
				"nba:1631260",
				"1631260",
				null,
				"AJ Green",
				[],
				"MIL",
				"20",
				"SF",
				"SG",
				"NBA2K",
				26,
				193.04,
				86.1825503,
				"./player-portraits/nba-1631260.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": 7.1,
						"GP": 78,
						"MIN": 29.1,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .135 }
				},
				[
					[
						78,
						57,
						66,
						52,
						45,
						39,
						69,
						59
					],
					74,
					74,
					82,
					"nba-official-1631260-2026-09-23",
					0
				]
			],
			[
				"nba:1631288",
				"1631288",
				null,
				"Jamal Cain",
				[],
				"ORL",
				"8",
				"SF",
				"PF",
				"NBA2K",
				27,
				200.66,
				86.63614267,
				"./player-portraits/nba-1631288.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 1.8,
						"GP": 40,
						"MIN": 12.1,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						72,
						72,
						47,
						55,
						52,
						60,
						70,
						56
					],
					72,
					72,
					78,
					"nba-official-1631288-2026-09-23",
					0
				]
			],
			[
				"nba:1631321",
				"1631321",
				null,
				"Sidy Cissoko",
				[],
				"POR",
				"91",
				"SF",
				"PF",
				"NBA2K",
				22,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1631321.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.6,
						"GP": 75,
						"MIN": 19.1,
						"STL": .7,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .123 }
				},
				[
					[
						73,
						64,
						61,
						56,
						58,
						52,
						77,
						66
					],
					74,
					78,
					86,
					"nba-official-1631321-2026-09-23",
					0
				]
			],
			[
				"nba:1631323",
				"1631323",
				null,
				"Simone Fontecchio",
				[],
				"MIA",
				"0",
				"PF",
				"SF",
				"NBA2K",
				30,
				200.66,
				94.80080533,
				"./player-portraits/nba-1631323.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 4.7,
						"GP": 70,
						"MIN": 16.7,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .184 }
				},
				[
					[
						77,
						63,
						55,
						55,
						52,
						56,
						68,
						60
					],
					73,
					73,
					78,
					"nba-official-1631323-2026-09-23",
					0
				]
			],
			[
				"nba:1631342",
				"1631342",
				null,
				"Daeqwon Plowden",
				[],
				"SAC",
				"29",
				"SF",
				"SG",
				"NBA2K",
				28,
				193.04,
				97.97595192,
				"./player-portraits/nba-1631342.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.7,
						"FG3A": 5.8,
						"GP": 32,
						"MIN": 26.4,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .157 }
				},
				[
					[
						70,
						66,
						60,
						58,
						50,
						46,
						78,
						57
					],
					71,
					71,
					79,
					"nba-official-1631342-2026-09-23",
					0
				]
			],
			[
				"nba:1631457",
				"1631457",
				null,
				"Alex Morales",
				[],
				"ORL",
				"30",
				"SF",
				"PF",
				"NBA2K",
				28,
				198.12,
				95.2543977,
				"./player-portraits/nba-1631457.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": .3,
						"GP": 4,
						"MIN": 5.9,
						"STL": 0,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .203 }
				},
				[
					[
						61,
						63,
						67,
						63,
						54,
						61,
						73,
						55
					],
					68,
					68,
					76,
					"nba-official-1631457-2026-09-23",
					2
				]
			],
			[
				"nba:1641705",
				"1641705",
				null,
				"Victor Wembanyama",
				[],
				"SAS",
				"1",
				"C",
				"PF",
				"NBA2K",
				22,
				223.52,
				106.59420695,
				"./player-portraits/nba-1641705.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.9,
						"FG3A": 5.5,
						"GP": 64,
						"MIN": 29.2,
						"STL": 1,
						"BLK": 3.1
					},
					"advanced": { "USG_PCT": .316 }
				},
				[
					[
						87,
						90,
						76,
						80,
						95,
						89,
						78,
						93
					],
					97,
					99,
					84,
					"nba-official-1641705-2026-09-23",
					0
				]
			],
			[
				"nba:1641706",
				"1641706",
				null,
				"Brandon Miller",
				[],
				"CHA",
				"24",
				"SF",
				"SG",
				"NBA2K",
				23,
				200.66,
				90.718474,
				"./player-portraits/nba-1641706.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.1,
						"FG3A": 8.2,
						"GP": 65,
						"MIN": 30.3,
						"STL": 1,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .272 }
				},
				[
					[
						82,
						69,
						76,
						66,
						59,
						55,
						80,
						73
					],
					83,
					86,
					84,
					"nba-official-1641706-2026-09-23",
					0
				]
			],
			[
				"nba:1641707",
				"1641707",
				null,
				"Taylor Hendricks",
				[],
				"MEM",
				"22",
				"C",
				"PF",
				"NBA2K",
				22,
				205.74,
				97.52235955,
				"./player-portraits/nba-1641707.png",
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 3.1,
						"GP": 59,
						"MIN": 19,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .157 }
				},
				[
					[
						73,
						71,
						59,
						58,
						60,
						72,
						77,
						60
					],
					74,
					78,
					78,
					"nba-official-1641707-2026-09-23",
					0
				]
			],
			[
				"nba:1641708",
				"1641708",
				null,
				"Amen Thompson",
				[],
				"HOU",
				"1",
				"SG",
				"PG",
				"NBA2K",
				23,
				200.66,
				90.718474,
				"./player-portraits/nba-1641708.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.2,
						"FG3A": 1.5,
						"GP": 79,
						"MIN": 37.4,
						"STL": 1.5,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .195 }
				},
				[
					[
						69,
						73,
						80,
						83,
						77,
						63,
						90,
						80
					],
					86,
					89,
					95,
					"nba-official-1641708-2026-09-23",
					0
				]
			],
			[
				"nba:1641709",
				"1641709",
				null,
				"Ausar Thompson",
				[],
				"DET",
				"9",
				"SF",
				"PF",
				"NBA2K",
				23,
				200.66,
				92.98643585,
				"./player-portraits/nba-1641709.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": .3,
						"GP": 73,
						"MIN": 26,
						"STL": 2,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						57,
						71,
						75,
						96,
						85,
						79,
						93,
						67
					],
					85,
					88,
					86,
					"nba-official-1641709-2026-09-23",
					0
				]
			],
			[
				"nba:1641710",
				"1641710",
				null,
				"Anthony Black",
				[],
				"ORL",
				"0",
				"SG",
				"PG",
				"NBA2K",
				22,
				200.66,
				90.718474,
				"./player-portraits/nba-1641710.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.1,
						"FG3A": 4.7,
						"GP": 64,
						"MIN": 29.8,
						"STL": 1.4,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .219 }
				},
				[
					[
						81,
						68,
						79,
						84,
						69,
						56,
						79,
						82
					],
					82,
					86,
					87,
					"nba-official-1641710-2026-09-23",
					0
				]
			],
			[
				"nba:1641711",
				"1641711",
				null,
				"Gradey Dick",
				[],
				"LAC",
				"1",
				"SF",
				"SG",
				"NBA2K",
				22,
				200.66,
				90.718474,
				"./player-portraits/nba-1641711.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 2.4,
						"GP": 76,
						"MIN": 14,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .176 }
				},
				[
					[
						76,
						59,
						64,
						66,
						56,
						60,
						76,
						63
					],
					75,
					79,
					86,
					"nba-official-1641711-2026-09-23",
					0
				]
			],
			[
				"nba:1641712",
				"1641712",
				null,
				"Rayan Rupert",
				[],
				"PHI",
				"21",
				"SF",
				"SG",
				"NBA2K",
				22,
				200.66,
				92.98643585,
				"./player-portraits/nba-1641712.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.9,
						"FG3A": 2.1,
						"GP": 64,
						"MIN": 16.8,
						"STL": .9,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .148 }
				},
				[
					[
						71,
						62,
						63,
						69,
						54,
						55,
						72,
						68
					],
					73,
					77,
					87,
					"nba-official-1641712-2026-09-23",
					0
				]
			],
			[
				"nba:1641713",
				"1641713",
				null,
				"GG Jackson",
				[],
				"MEM",
				"45",
				"SF",
				"PF",
				"NBA2K",
				21,
				205.74,
				95.2543977,
				"./player-portraits/nba-1641713.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.3,
						"FG3A": 3.5,
						"GP": 55,
						"MIN": 21.4,
						"STL": .6,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .23 }
				},
				[
					[
						76,
						72,
						58,
						55,
						63,
						61,
						76,
						59
					],
					77,
					82,
					82,
					"nba-official-1641713-2026-09-23",
					0
				]
			],
			[
				"nba:1641715",
				"1641715",
				null,
				"Cam Whitmore",
				[],
				"DEN",
				"1",
				"SF",
				"PF",
				"MANUAL_OVERRIDE",
				22,
				198.12,
				104.32624510000001,
				"./player-portraits/nba-1641715.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": 2.7,
						"GP": 21,
						"MIN": 16.9,
						"STL": .7,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .225 }
				},
				[
					[
						68,
						67,
						70,
						63,
						56,
						52,
						81,
						59
					],
					73,
					77,
					68,
					"nba-official-1641715-2026-09-23",
					0
				]
			],
			[
				"nba:1641716",
				"1641716",
				null,
				"Jarace Walker",
				[],
				"IND",
				"5",
				"SF",
				"PF",
				"NBA2K",
				23,
				200.66,
				106.59420695,
				"./player-portraits/nba-1641716.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.6,
						"FG3A": 4.7,
						"GP": 76,
						"MIN": 25.7,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .2 }
				},
				[
					[
						71,
						70,
						63,
						57,
						66,
						72,
						84,
						65
					],
					77,
					80,
					88,
					"nba-official-1641716-2026-09-23",
					0
				]
			],
			[
				"nba:1641717",
				"1641717",
				null,
				"Cason Wallace",
				[],
				"OKC",
				"22",
				"SG",
				"PG",
				"NBA2K",
				22,
				190.5,
				88.45051215000001,
				"./player-portraits/nba-1641717.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 3.7,
						"GP": 77,
						"MIN": 26.6,
						"STL": 1.9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .141 }
				},
				[
					[
						75,
						58,
						72,
						94,
						71,
						45,
						79,
						80
					],
					81,
					85,
					91,
					"nba-official-1641717-2026-09-23",
					0
				]
			],
			[
				"nba:1641718",
				"1641718",
				null,
				"Keyonte George",
				[],
				"UTA",
				"3",
				"PG",
				"SG",
				"NBA2K",
				22,
				193.04,
				83.91458845000001,
				"./player-portraits/nba-1641718.png",
				"2026-27",
				{
					"base": {
						"FGA": 16.3,
						"FG3A": 6.7,
						"GP": 54,
						"MIN": 33.1,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .275 }
				},
				[
					[
						84,
						69,
						83,
						56,
						43,
						51,
						76,
						70
					],
					84,
					88,
					84,
					"nba-official-1641718-2026-09-23",
					0
				]
			],
			[
				"nba:1641722",
				"1641722",
				null,
				"Jordan Hawkins",
				[],
				"MEM",
				"24",
				"SG",
				"SF",
				"NBA2K",
				24,
				195.58,
				86.1825503,
				"./player-portraits/nba-1641722.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 2.6,
						"GP": 51,
						"MIN": 13.6,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .175 }
				},
				[
					[
						69,
						54,
						65,
						57,
						52,
						46,
						71,
						63
					],
					71,
					73,
					85,
					"nba-official-1641722-2026-09-23",
					0
				]
			],
			[
				"nba:1641723",
				"1641723",
				null,
				"Kobe Bufkin",
				[],
				"NOP",
				"4",
				"SG",
				"PG",
				"NBA2K",
				23,
				193.04,
				88.45051215000001,
				"./player-portraits/nba-1641723.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": 1.6,
						"GP": 16,
						"MIN": 7.5,
						"STL": .1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .219 }
				},
				[
					[
						68,
						63,
						77,
						52,
						50,
						56,
						79,
						53
					],
					70,
					73,
					73,
					"nba-official-1641723-2026-09-23",
					0
				]
			],
			[
				"nba:1641724",
				"1641724",
				null,
				"Jett Howard",
				[],
				"DAL",
				"13",
				"SG",
				"SF",
				"NBA2K",
				23,
				203.2,
				97.52235955,
				"./player-portraits/nba-1641724.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.6,
						"FG3A": 2.6,
						"GP": 55,
						"MIN": 12.6,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .166 }
				},
				[
					[
						73,
						64,
						64,
						55,
						57,
						48,
						73,
						61
					],
					71,
					74,
					82,
					"nba-official-1641724-2026-09-23",
					0
				]
			],
			[
				"nba:1641725",
				"1641725",
				null,
				"Trey Alexander",
				[],
				"UTA",
				"23",
				"PG",
				"SG",
				"MANUAL_OVERRIDE",
				23,
				195.58,
				83.91458845000001,
				"./player-portraits/nba-1641725.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.1,
						"FG3A": 1.3,
						"GP": 9,
						"MIN": 12.3,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .148 }
				},
				[
					[
						70,
						50,
						69,
						49,
						35,
						42,
						69,
						53
					],
					68,
					71,
					84,
					"nba-official-1641725-2026-09-23",
					0
				]
			],
			[
				"nba:1641726",
				"1641726",
				null,
				"Dereck Lively II",
				[],
				"DAL",
				"2",
				"C",
				null,
				"NBA2K",
				22,
				215.9,
				104.32624510000001,
				"./player-portraits/nba-1641726.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.6,
						"FG3A": 0,
						"GP": 7,
						"MIN": 16.5,
						"STL": .6,
						"BLK": 1.6
					},
					"advanced": { "USG_PCT": .113 }
				},
				[
					[
						62,
						78,
						59,
						59,
						83,
						79,
						69,
						71
					],
					79,
					83,
					57,
					"nba-official-1641726-2026-09-23",
					0
				]
			],
			[
				"nba:1641729",
				"1641729",
				null,
				"Brice Sensabaugh",
				[],
				"UTA",
				"28",
				"SF",
				"PF",
				"NBA2K",
				22,
				198.12,
				106.59420695,
				"./player-portraits/nba-1641729.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.4,
						"FG3A": 5.9,
						"GP": 75,
						"MIN": 23.5,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .244 }
				},
				[
					[
						77,
						69,
						64,
						48,
						52,
						60,
						70,
						58
					],
					78,
					82,
					89,
					"nba-official-1641729-2026-09-23",
					0
				]
			],
			[
				"nba:1641730",
				"1641730",
				null,
				"Noah Clowney",
				[],
				"BKN",
				"21",
				"PF",
				"SF",
				"NBA2K",
				22,
				208.28,
				95.2543977,
				"./player-portraits/nba-1641730.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.6,
						"FG3A": 5.9,
						"GP": 66,
						"MIN": 27,
						"STL": .8,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .202 }
				},
				[
					[
						68,
						70,
						56,
						55,
						68,
						65,
						73,
						71
					],
					75,
					79,
					83,
					"nba-official-1641730-2026-09-23",
					0
				]
			],
			[
				"nba:1641731",
				"1641731",
				null,
				"Bilal Coulibaly",
				[],
				"WAS",
				"0",
				"SF",
				"SG",
				"NBA2K",
				22,
				200.66,
				88.45051215000001,
				"./player-portraits/nba-1641731.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.7,
						"FG3A": 3.6,
						"GP": 56,
						"MIN": 26.2,
						"STL": 1.3,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .193 }
				},
				[
					[
						65,
						66,
						63,
						75,
						72,
						55,
						81,
						67
					],
					76,
					80,
					81,
					"nba-official-1641731-2026-09-23",
					0
				]
			],
			[
				"nba:1641737",
				"1641737",
				null,
				"Adem Bona",
				[],
				"PHI",
				"30",
				"C",
				null,
				"NBA2K",
				23,
				208.28,
				106.59420695,
				"./player-portraits/nba-1641737.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": .1,
						"GP": 71,
						"MIN": 17.4,
						"STL": .4,
						"BLK": 1.2
					},
					"advanced": { "USG_PCT": .108 }
				},
				[
					[
						58,
						67,
						44,
						47,
						75,
						70,
						80,
						56
					],
					75,
					78,
					86,
					"nba-official-1641737-2026-09-23",
					0
				]
			],
			[
				"nba:1641738",
				"1641738",
				null,
				"Kobe Brown",
				[],
				"IND",
				"24",
				"PF",
				"SF",
				"NBA2K",
				26,
				200.66,
				113.3980925,
				"./player-portraits/nba-1641738.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.4,
						"FG3A": 2.3,
						"GP": 61,
						"MIN": 15.8,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .154 }
				},
				[
					[
						76,
						71,
						64,
						54,
						58,
						62,
						71,
						62
					],
					73,
					73,
					83,
					"nba-official-1641738-2026-09-23",
					0
				]
			],
			[
				"nba:1641739",
				"1641739",
				null,
				"Toumani Camara",
				[],
				"POR",
				"33",
				"PF",
				"SF",
				"NBA2K",
				26,
				200.66,
				104.32624510000001,
				"./player-portraits/nba-1641739.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.9,
						"FG3A": 7.2,
						"GP": 82,
						"MIN": 33.3,
						"STL": 1.1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						73,
						73,
						60,
						89,
						80,
						44,
						81,
						80
					],
					81,
					81,
					96,
					"nba-official-1641739-2026-09-23",
					0
				]
			],
			[
				"nba:1641740",
				"1641740",
				null,
				"Jaylen Clark",
				[],
				"MIN",
				"7",
				"SF",
				"SG",
				"NBA2K",
				24,
				195.58,
				92.98643585,
				"./player-portraits/nba-1641740.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.4,
						"FG3A": 1.5,
						"GP": 68,
						"MIN": 13.1,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .126 }
				},
				[
					[
						68,
						61,
						61,
						82,
						60,
						51,
						78,
						68
					],
					74,
					76,
					87,
					"nba-official-1641740-2026-09-23",
					0
				]
			],
			[
				"nba:1641744",
				"1641744",
				null,
				"Zach Edey",
				[],
				"MEM",
				"14",
				"C",
				null,
				"NBA2K",
				24,
				220.98,
				138.34567285,
				"./player-portraits/nba-1641744.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.9,
						"FG3A": .5,
						"GP": 11,
						"MIN": 25.8,
						"STL": .6,
						"BLK": 1.9
					},
					"advanced": { "USG_PCT": .2 }
				},
				[
					[
						77,
						76,
						46,
						49,
						81,
						89,
						63,
						71
					],
					80,
					82,
					57,
					"nba-official-1641744-2026-09-23",
					0
				]
			],
			[
				"nba:1641745",
				"1641745",
				null,
				"Adam Flagler",
				[],
				"SAC",
				"14",
				"PG",
				"SG",
				"NBA2K",
				26,
				185.42000000000002,
				81.6466266,
				"./player-portraits/nba-1641745.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						70,
						56,
						63,
						51,
						41,
						35,
						70,
						54
					],
					67,
					67,
					78,
					"nba-official-1641745-2026-09-23",
					4
				]
			],
			[
				"nba:1641747",
				"1641747",
				null,
				"DaRon Holmes II",
				[],
				"DEN",
				"14",
				"C",
				"PF",
				"NBA2K",
				24,
				205.74,
				102.05828325,
				"./player-portraits/nba-1641747.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": 1.8,
						"GP": 25,
						"MIN": 8.4,
						"STL": 0,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						72,
						71,
						52,
						56,
						69,
						50,
						74,
						60
					],
					71,
					73,
					73,
					"nba-official-1641747-2026-09-23",
					0
				]
			],
			[
				"nba:1641748",
				"1641748",
				null,
				"Andre Jackson Jr.",
				[],
				"TOR",
				"44",
				"SF",
				"SG",
				"NBA2K",
				24,
				198.12,
				94.80080533,
				"./player-portraits/nba-1641748.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": 1.3,
						"GP": 48,
						"MIN": 8.5,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .17 }
				},
				[
					[
						67,
						60,
						64,
						73,
						56,
						57,
						79,
						63
					],
					71,
					73,
					80,
					"nba-official-1641748-2026-09-23",
					0
				]
			],
			[
				"nba:1641750",
				"1641750",
				null,
				"Ryan Kalkbrenner",
				[],
				"CHA",
				"11",
				"C",
				null,
				"NBA2K",
				24,
				215.9,
				116.11964672,
				"./player-portraits/nba-1641750.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.2,
						"FG3A": .1,
						"GP": 69,
						"MIN": 21.4,
						"STL": .5,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .113 }
				},
				[
					[
						64,
						74,
						43,
						47,
						80,
						74,
						63,
						62
					],
					78,
					80,
					87,
					"nba-official-1641750-2026-09-23",
					0
				]
			],
			[
				"nba:1641751",
				"1641751",
				null,
				"Arthur Kaluma",
				[],
				"LAL",
				null,
				"PF",
				"SF",
				"NBA2K",
				24,
				200.66,
				102.05828325,
				"./player-portraits/nba-1641751.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						68,
						66,
						62,
						60,
						57,
						53,
						75,
						54
					],
					68,
					70,
					86,
					"nba-official-1641751-2026-09-23",
					2
				]
			],
			[
				"nba:1641757",
				"1641757",
				null,
				"Jordan Miller",
				[],
				"LAC",
				"22",
				"SF",
				"SG",
				"NBA2K",
				26,
				195.58,
				87.99691978,
				"./player-portraits/nba-1641757.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 1.8,
						"GP": 60,
						"MIN": 22.1,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						78,
						72,
						64,
						55,
						51,
						51,
						76,
						58
					],
					74,
					74,
					79,
					"nba-official-1641757-2026-09-23",
					0
				]
			],
			[
				"nba:1641759",
				"1641759",
				null,
				"Dillon Mitchell",
				[],
				"BOS",
				null,
				"SF",
				"PF",
				"NBA2K",
				22,
				203.2,
				92.98643585,
				"./player-portraits/nba-1641759.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						43,
						67,
						64,
						64,
						63,
						66,
						78,
						53
					],
					68,
					72,
					78,
					"nba-official-1641759-2026-09-23",
					0
				]
			],
			[
				"nba:1641761",
				"1641761",
				null,
				"Grant Nelson",
				[],
				"BKN",
				"16",
				"C",
				"PF",
				"NBA2K",
				24,
				213.36,
				97.52235955,
				"./player-portraits/nba-1641761.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 0,
						"GP": 4,
						"MIN": 8.8,
						"STL": .3,
						"BLK": 1.3
					},
					"advanced": { "USG_PCT": .222 }
				},
				[
					[
						69,
						68,
						53,
						43,
						56,
						63,
						65,
						55
					],
					70,
					72,
					83,
					"nba-official-1641761-2026-09-23",
					2
				]
			],
			[
				"nba:1641763",
				"1641763",
				null,
				"Julian Phillips",
				[],
				"HOU",
				"4",
				"SF",
				"PF",
				"NBA2K",
				22,
				198.12,
				91.17206637000001,
				"./player-portraits/nba-1641763.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": 1.4,
						"GP": 48,
						"MIN": 8.9,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .134 }
				},
				[
					[
						70,
						67,
						57,
						63,
						57,
						49,
						74,
						63
					],
					71,
					75,
					86,
					"nba-official-1641763-2026-09-23",
					2
				]
			],
			[
				"nba:1641764",
				"1641764",
				null,
				"Brandin Podziemski",
				[],
				"GSW",
				"2",
				"PG",
				"SG",
				"MANUAL_OVERRIDE",
				23,
				193.04,
				92.98643585,
				"./player-portraits/nba-1641764.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.6,
						"FG3A": 5,
						"GP": 82,
						"MIN": 28.4,
						"STL": 1.1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						84,
						70,
						74,
						60,
						52,
						53,
						79,
						69
					],
					81,
					84,
					93,
					"nba-official-1641764-2026-09-23",
					0
				]
			],
			[
				"nba:1641765",
				"1641765",
				null,
				"Olivier-Maxence Prosper",
				[],
				"MEM",
				"18",
				"PF",
				"SF",
				"NBA2K",
				24,
				200.66,
				104.32624510000001,
				"./player-portraits/nba-1641765.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 2.8,
						"GP": 53,
						"MIN": 18.6,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .183 }
				},
				[
					[
						77,
						73,
						58,
						65,
						65,
						60,
						82,
						65
					],
					75,
					77,
					85,
					"nba-official-1641765-2026-09-23",
					0
				]
			],
			[
				"nba:1641767",
				"1641767",
				null,
				"Ben Sheppard",
				[],
				"IND",
				"26",
				"SG",
				"SF",
				"NBA2K",
				25,
				198.12,
				86.1825503,
				"./player-portraits/nba-1641767.png",
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 3.6,
						"GP": 65,
						"MIN": 21.4,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						75,
						63,
						67,
						70,
						56,
						50,
						79,
						69
					],
					73,
					74,
					82,
					"nba-official-1641767-2026-09-23",
					0
				]
			],
			[
				"nba:1641771",
				"1641771",
				null,
				"Jalen Slawson",
				[],
				"IND",
				"18",
				"SF",
				"PF",
				"NBA2K",
				26,
				200.66,
				97.52235955,
				"./player-portraits/nba-1641771.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.9,
						"FG3A": 3.1,
						"GP": 13,
						"MIN": 23.9,
						"STL": 1.5,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						71,
						65,
						56,
						64,
						68,
						67,
						69,
						60
					],
					71,
					71,
					79,
					"nba-official-1641771-2026-09-23",
					0
				]
			],
			[
				"nba:1641772",
				"1641772",
				null,
				"Nae'Qwan Tomlin",
				[],
				"CLE",
				"35",
				"PF",
				"C",
				"NBA2K",
				25,
				203.2,
				95.2543977,
				"./player-portraits/nba-1641772.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.9,
						"FG3A": 1.8,
						"GP": 64,
						"MIN": 15.7,
						"STL": .6,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .151 }
				},
				[
					[
						67,
						70,
						63,
						64,
						67,
						56,
						75,
						62
					],
					71,
					72,
					86,
					"nba-official-1641772-2026-09-23",
					0
				]
			],
			[
				"nba:1641774",
				"1641774",
				null,
				"Tristan Vukcevic",
				[],
				"WAS",
				"00",
				"C",
				null,
				"NBA2K",
				23,
				213.36,
				99.79032140000001,
				"./player-portraits/nba-1641774.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": 2.9,
						"GP": 49,
						"MIN": 13.7,
						"STL": .5,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .259 }
				},
				[
					[
						76,
						77,
						50,
						45,
						64,
						64,
						68,
						55
					],
					72,
					75,
					79,
					"nba-official-1641774-2026-09-23",
					0
				]
			],
			[
				"nba:1641775",
				"1641775",
				null,
				"Jordan Walsh",
				[],
				"BOS",
				"27",
				"SG",
				"SF",
				"NBA2K",
				22,
				198.12,
				92.98643585,
				"./player-portraits/nba-1641775.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.9,
						"FG3A": 1.8,
						"GP": 68,
						"MIN": 17.8,
						"STL": .7,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .114 }
				},
				[
					[
						68,
						64,
						60,
						82,
						69,
						60,
						83,
						70
					],
					77,
					81,
					86,
					"nba-official-1641775-2026-09-23",
					0
				]
			],
			[
				"nba:1641780",
				"1641780",
				null,
				"Johni Broome",
				[],
				"LAC",
				"22",
				"PF",
				"C",
				"NBA2K",
				24,
				205.74,
				110.67653828,
				"./player-portraits/nba-1641780.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.2,
						"FG3A": .5,
						"GP": 11,
						"MIN": 5,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .226 }
				},
				[
					[
						65,
						68,
						63,
						57,
						69,
						69,
						68,
						58
					],
					70,
					72,
					68,
					"nba-official-1641780-2026-09-23",
					0
				]
			],
			[
				"nba:1641783",
				"1641783",
				null,
				"Tristan da Silva",
				[],
				"ORL",
				"23",
				"SF",
				"PF",
				"NBA2K",
				25,
				203.2,
				98.42954429000001,
				"./player-portraits/nba-1641783.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.1,
						"FG3A": 4.2,
						"GP": 77,
						"MIN": 24.7,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						76,
						74,
						61,
						55,
						57,
						50,
						76,
						66
					],
					77,
					78,
					92,
					"nba-official-1641783-2026-09-23",
					0
				]
			],
			[
				"nba:1641790",
				"1641790",
				null,
				"PJ Hall",
				[],
				"CHA",
				"16",
				"C",
				"PF",
				"NBA2K",
				24,
				203.2,
				111.13013065000001,
				"./player-portraits/nba-1641790.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": .3,
						"GP": 19,
						"MIN": 11.2,
						"STL": .2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .17 }
				},
				[
					[
						68,
						66,
						52,
						49,
						56,
						81,
						73,
						51
					],
					70,
					72,
					81,
					"nba-official-1641790-2026-09-23",
					2
				]
			],
			[
				"nba:1641794",
				"1641794",
				null,
				"Dillon Jones",
				[],
				"PHI",
				null,
				"PF",
				"C",
				"NBA2K",
				24,
				195.58,
				106.59420695,
				"./player-portraits/nba-1641794.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.3,
						"FG3A": .7,
						"GP": 7,
						"MIN": 5.6,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .111 }
				},
				[
					[
						57,
						59,
						66,
						60,
						60,
						64,
						77,
						57
					],
					69,
					71,
					80,
					"nba-official-1641794-2026-09-23",
					0
				]
			],
			[
				"nba:1641796",
				"1641796",
				null,
				"Pelle Larsson",
				[],
				"MIA",
				"9",
				"SF",
				"PG",
				"NBA2K",
				25,
				195.58,
				97.52235955,
				"./player-portraits/nba-1641796.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": 2.7,
						"GP": 70,
						"MIN": 26.4,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .165 }
				},
				[
					[
						82,
						66,
						67,
						60,
						49,
						46,
						79,
						64
					],
					78,
					79,
					84,
					"nba-official-1641796-2026-09-23",
					0
				]
			],
			[
				"nba:1641800",
				"1641800",
				null,
				"Meechie Johnson",
				[],
				"LAL",
				null,
				"SG",
				null,
				"INFERRED",
				24,
				187.96,
				81.6466266,
				"./player-portraits/nba-1641800.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						64,
						60,
						61,
						61,
						54,
						56,
						61,
						60
					],
					60,
					62,
					68,
					"nba-official-1641800-2026-09-23",
					5
				]
			],
			[
				"nba:1641824",
				"1641824",
				null,
				"Matas Buzelis",
				[],
				"CHI",
				"14",
				"SF",
				"PF",
				"NBA2K",
				21,
				203.2,
				88.90410452,
				"./player-portraits/nba-1641824.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.5,
						"FG3A": 6.4,
						"GP": 77,
						"MIN": 29.2,
						"STL": .7,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .223 }
				},
				[
					[
						80,
						74,
						65,
						55,
						61,
						56,
						80,
						68
					],
					81,
					86,
					92,
					"nba-official-1641824-2026-09-23",
					0
				]
			],
			[
				"nba:1641842",
				"1641842",
				null,
				"Ronald Holland II",
				[],
				"DET",
				"5",
				"PF",
				"SF",
				"NBA2K",
				21,
				203.2,
				93.44002822,
				"./player-portraits/nba-1641842.png",
				"2026-27",
				{
					"base": {
						"FGA": 7,
						"FG3A": 2.5,
						"GP": 78,
						"MIN": 19.9,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .184 }
				},
				[
					[
						60,
						64,
						67,
						77,
						80,
						68,
						83,
						61
					],
					74,
					79,
					90,
					"nba-official-1641842-2026-09-23",
					0
				]
			],
			[
				"nba:1641844",
				"1641844",
				null,
				"Tarik Biberovic",
				[],
				"DAL",
				null,
				"SF",
				"SG",
				"NBA2K",
				25,
				200.66,
				98.88313666,
				"./player-portraits/nba-1641844.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						77,
						61,
						58,
						51,
						43,
						43,
						64,
						55
					],
					71,
					72,
					80,
					"nba-official-1641844-2026-09-23",
					0
				]
			],
			[
				"nba:1641854",
				"1641854",
				null,
				"Craig Porter Jr.",
				[],
				"CLE",
				"9",
				"PG",
				null,
				"NBA2K",
				26,
				185.42000000000002,
				81.6466266,
				"./player-portraits/nba-1641854.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 1.5,
						"GP": 64,
						"MIN": 17.9,
						"STL": .9,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .119 }
				},
				[
					[
						72,
						58,
						74,
						69,
						55,
						57,
						76,
						69
					],
					72,
					72,
					84,
					"nba-official-1641854-2026-09-23",
					0
				]
			],
			[
				"nba:1641868",
				"1641868",
				null,
				"Jake Stephens",
				[],
				"MIL",
				null,
				"C",
				null,
				"INFERRED",
				26,
				210.82,
				122.4699399,
				"./player-portraits/nba-1641868.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						55,
						67,
						54,
						58,
						69,
						69,
						61,
						61
					],
					62,
					62,
					74,
					"nba-official-1641868-2026-09-23",
					5
				]
			],
			[
				"nba:1641869",
				"1641869",
				null,
				"Malachi Smith",
				[],
				"TOR",
				"18",
				"SG",
				"PG",
				"NBA2K",
				26,
				193.04,
				92.98643585,
				"./player-portraits/nba-1641869.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 3.1,
						"GP": 15,
						"MIN": 23.9,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						74,
						58,
						74,
						63,
						49,
						47,
						70,
						63
					],
					70,
					70,
					80,
					"nba-official-1641869-2026-09-23",
					2
				]
			],
			[
				"nba:1641989",
				"1641989",
				null,
				"Elijah Harkless",
				[],
				"DET",
				"16",
				"PG",
				"SG",
				"NBA2K",
				26,
				190.5,
				88.45051215000001,
				"./player-portraits/nba-1641989.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.2,
						"FG3A": 3.4,
						"GP": 26,
						"MIN": 21,
						"STL": 1.2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						72,
						53,
						73,
						75,
						53,
						54,
						78,
						68
					],
					70,
					70,
					82,
					"nba-official-1641989-2026-09-23",
					0
				]
			],
			[
				"nba:1641998",
				"1641998",
				null,
				"Trey Jemison III",
				[],
				"TOR",
				"50",
				"C",
				null,
				"NBA2K",
				26,
				208.28,
				122.4699399,
				"./player-portraits/nba-1641998.png",
				"2026-27",
				{
					"base": {
						"FGA": .8,
						"FG3A": 0,
						"GP": 13,
						"MIN": 6.3,
						"STL": .1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .099 }
				},
				[
					[
						48,
						69,
						42,
						52,
						72,
						70,
						71,
						59
					],
					71,
					71,
					79,
					"nba-official-1641998-2026-09-23",
					0
				]
			],
			[
				"nba:1642066",
				"1642066",
				null,
				"Myron Gardner",
				[],
				"MIA",
				"15",
				"SG",
				"SF",
				"NBA2K",
				25,
				195.58,
				99.79032140000001,
				"./player-portraits/nba-1642066.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.7,
						"FG3A": 1.4,
						"GP": 45,
						"MIN": 9.1,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .139 }
				},
				[
					[
						75,
						65,
						67,
						63,
						60,
						67,
						74,
						67
					],
					73,
					74,
					85,
					"nba-official-1642066-2026-09-23",
					0
				]
			],
			[
				"nba:1642258",
				"1642258",
				null,
				"Zaccharie Risacher",
				[],
				"DAL",
				"10",
				"SG",
				"SF",
				"NBA2K",
				21,
				203.2,
				90.718474,
				"./player-portraits/nba-1642258.png",
				"2026-27",
				{
					"base": {
						"FGA": 8,
						"FG3A": 3.9,
						"GP": 67,
						"MIN": 22.4,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						76,
						71,
						67,
						78,
						68,
						62,
						77,
						75
					],
					78,
					83,
					86,
					"nba-official-1642258-2026-09-23",
					0
				]
			],
			[
				"nba:1642259",
				"1642259",
				null,
				"Alex Sarr",
				[],
				"WAS",
				"20",
				"C",
				"PF",
				"NBA2K",
				21,
				213.36,
				92.98643585,
				"./player-portraits/nba-1642259.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.7,
						"FG3A": 3.1,
						"GP": 48,
						"MIN": 27.2,
						"STL": .8,
						"BLK": 2
					},
					"advanced": { "USG_PCT": .252 }
				},
				[
					[
						72,
						77,
						63,
						70,
						78,
						73,
						76,
						74
					],
					81,
					86,
					78,
					"nba-official-1642259-2026-09-23",
					0
				]
			],
			[
				"nba:1642260",
				"1642260",
				null,
				"Nikola Topić",
				[],
				"OKC",
				"44",
				"PG",
				"SG",
				"NBA2K",
				21,
				198.12,
				90.718474,
				"./player-portraits/nba-1642260.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.1,
						"FG3A": 1.5,
						"GP": 10,
						"MIN": 16,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .204 }
				},
				[
					[
						72,
						64,
						81,
						55,
						50,
						42,
						74,
						62
					],
					72,
					77,
					50,
					"nba-official-1642260-2026-09-23",
					0
				]
			],
			[
				"nba:1642261",
				"1642261",
				null,
				"Dalton Knecht",
				[],
				"LAL",
				"4",
				"SF",
				"SG",
				"NBA2K",
				25,
				198.12,
				97.52235955,
				"./player-portraits/nba-1642261.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.5,
						"FG3A": 2.1,
						"GP": 54,
						"MIN": 10.2,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						75,
						67,
						61,
						52,
						54,
						48,
						74,
						54
					],
					74,
					75,
					87,
					"nba-official-1642261-2026-09-23",
					0
				]
			],
			[
				"nba:1642262",
				"1642262",
				null,
				"Cody Williams",
				[],
				"MIN",
				"9",
				"PF",
				"SF",
				"NBA2K",
				21,
				203.2,
				86.1825503,
				"./player-portraits/nba-1642262.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.6,
						"FG3A": 2,
						"GP": 67,
						"MIN": 24.3,
						"STL": .8,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						72,
						72,
						67,
						62,
						64,
						47,
						80,
						62
					],
					73,
					78,
					88,
					"nba-official-1642262-2026-09-23",
					0
				]
			],
			[
				"nba:1642263",
				"1642263",
				null,
				"Reed Sheppard",
				[],
				"HOU",
				"15",
				"PG",
				"SG",
				"NBA2K",
				22,
				187.96,
				83.91458845000001,
				"./player-portraits/nba-1642263.png",
				"2026-27",
				{
					"base": {
						"FGA": 11.5,
						"FG3A": 7,
						"GP": 82,
						"MIN": 26.2,
						"STL": 1.5,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						78,
						62,
						78,
						79,
						57,
						38,
						85,
						72
					],
					78,
					82,
					91,
					"nba-official-1642263-2026-09-23",
					0
				]
			],
			[
				"nba:1642264",
				"1642264",
				null,
				"Stephon Castle",
				[],
				"SAS",
				"5",
				"SG",
				"SF",
				"NBA2K",
				21,
				198.12,
				97.52235955,
				"./player-portraits/nba-1642264.png",
				"2026-27",
				{
					"base": {
						"FGA": 12,
						"FG3A": 3.6,
						"GP": 68,
						"MIN": 30,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .243 }
				},
				[
					[
						81,
						78,
						82,
						82,
						75,
						58,
						83,
						87
					],
					86,
					91,
					89,
					"nba-official-1642264-2026-09-23",
					0
				]
			],
			[
				"nba:1642265",
				"1642265",
				null,
				"Rob Dillingham",
				[],
				"CHI",
				"7",
				"PG",
				"SG",
				"NBA2K",
				21,
				187.96,
				79.37866475,
				"./player-portraits/nba-1642265.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.3,
						"FG3A": 2,
						"GP": 65,
						"MIN": 14.9,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .218 }
				},
				[
					[
						73,
						57,
						77,
						61,
						41,
						47,
						80,
						63
					],
					73,
					78,
					84,
					"nba-official-1642265-2026-09-23",
					0
				]
			],
			[
				"nba:1642266",
				"1642266",
				null,
				"Ja'Kobe Walter",
				[],
				"TOR",
				"14",
				"SF",
				"SG",
				"NBA2K",
				22,
				193.04,
				81.6466266,
				"./player-portraits/nba-1642266.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.6,
						"FG3A": 3.7,
						"GP": 72,
						"MIN": 20.5,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						80,
						65,
						66,
						59,
						51,
						51,
						80,
						67
					],
					78,
					82,
					84,
					"nba-official-1642266-2026-09-23",
					0
				]
			],
			[
				"nba:1642267",
				"1642267",
				null,
				"Bub Carrington",
				[],
				"WAS",
				"7",
				"PG",
				"SG",
				"NBA2K",
				21,
				193.04,
				86.1825503,
				"./player-portraits/nba-1642267.png",
				"2026-27",
				{
					"base": {
						"FGA": 9,
						"FG3A": 5,
						"GP": 82,
						"MIN": 27.7,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .174 }
				},
				[
					[
						78,
						60,
						78,
						49,
						44,
						39,
						76,
						65
					],
					75,
					80,
					96,
					"nba-official-1642267-2026-09-23",
					0
				]
			],
			[
				"nba:1642268",
				"1642268",
				null,
				"Isaiah Collier",
				[],
				"UTA",
				"8",
				"PG",
				null,
				"NBA2K",
				21,
				193.04,
				95.2543977,
				"./player-portraits/nba-1642268.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.7,
						"FG3A": 1.7,
						"GP": 59,
						"MIN": 25.7,
						"STL": 1.1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .204 }
				},
				[
					[
						68,
						66,
						89,
						55,
						40,
						58,
						82,
						62
					],
					78,
					83,
					83,
					"nba-official-1642268-2026-09-23",
					0
				]
			],
			[
				"nba:1642269",
				"1642269",
				null,
				"Devin Carter",
				[],
				"BOS",
				"22",
				"PG",
				"SG",
				"NBA2K",
				24,
				187.96,
				88.45051215000001,
				"./player-portraits/nba-1642269.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 3,
						"GP": 38,
						"MIN": 18.4,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .226 }
				},
				[
					[
						76,
						62,
						79,
						70,
						58,
						59,
						87,
						69
					],
					75,
					77,
					77,
					"nba-official-1642269-2026-09-23",
					0
				]
			],
			[
				"nba:1642270",
				"1642270",
				null,
				"Donovan Clingan",
				[],
				"POR",
				"23",
				"C",
				null,
				"NBA2K",
				22,
				218.44,
				127.00586360000001,
				"./player-portraits/nba-1642270.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.9,
						"FG3A": 3.2,
						"GP": 77,
						"MIN": 27.2,
						"STL": .6,
						"BLK": 1.7
					},
					"advanced": { "USG_PCT": .163 }
				},
				[
					[
						81,
						74,
						49,
						56,
						88,
						91,
						62,
						76
					],
					84,
					88,
					88,
					"nba-official-1642270-2026-09-23",
					0
				]
			],
			[
				"nba:1642271",
				"1642271",
				null,
				"Kyle Filipowski",
				[],
				"UTA",
				"2",
				"C",
				"PF",
				"NBA2K",
				22,
				210.82,
				113.3980925,
				"./player-portraits/nba-1642271.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.5,
						"FG3A": 3,
						"GP": 77,
						"MIN": 23.4,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .197 }
				},
				[
					[
						69,
						70,
						62,
						56,
						61,
						79,
						73,
						60
					],
					74,
					78,
					90,
					"nba-official-1642271-2026-09-23",
					0
				]
			],
			[
				"nba:1642272",
				"1642272",
				null,
				"Jared McCain",
				[],
				"OKC",
				"3",
				"SG",
				"PG",
				"NBA2K",
				22,
				190.5,
				88.45051215000001,
				"./player-portraits/nba-1642272.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.2,
						"FG3A": 3.8,
						"GP": 67,
						"MIN": 17.3,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .198 }
				},
				[
					[
						84,
						61,
						72,
						58,
						50,
						46,
						73,
						72
					],
					80,
					84,
					78,
					"nba-official-1642272-2026-09-23",
					0
				]
			],
			[
				"nba:1642273",
				"1642273",
				null,
				"Kyshawn George",
				[],
				"WAS",
				"18",
				"SG",
				"SF",
				"NBA2K",
				22,
				203.2,
				90.718474,
				"./player-portraits/nba-1642273.png",
				"2026-27",
				{
					"base": {
						"FGA": 12,
						"FG3A": 5.4,
						"GP": 48,
						"MIN": 29,
						"STL": 1,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .222 }
				},
				[
					[
						85,
						68,
						68,
						62,
						68,
						49,
						74,
						75
					],
					81,
					85,
					80,
					"nba-official-1642273-2026-09-23",
					0
				]
			],
			[
				"nba:1642274",
				"1642274",
				null,
				"Yves Missi",
				[],
				"NOP",
				"21",
				"C",
				"PF",
				"NBA2K",
				22,
				210.82,
				106.59420695,
				"./player-portraits/nba-1642274.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 0,
						"GP": 66,
						"MIN": 19.7,
						"STL": .3,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .122 }
				},
				[
					[
						47,
						68,
						36,
						49,
						76,
						75,
						79,
						56
					],
					75,
					79,
					87,
					"nba-official-1642274-2026-09-23",
					0
				]
			],
			[
				"nba:1642275",
				"1642275",
				null,
				"Tidjane Salaün",
				[],
				"CHA",
				"31",
				"PF",
				"SF",
				"NBA2K",
				21,
				208.28,
				93.89362059,
				"./player-portraits/nba-1642275.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": 2.2,
						"GP": 37,
						"MIN": 15.6,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .147 }
				},
				[
					[
						72,
						68,
						51,
						63,
						61,
						70,
						78,
						60
					],
					74,
					79,
					81,
					"nba-official-1642275-2026-09-23",
					0
				]
			],
			[
				"nba:1642276",
				"1642276",
				null,
				"Kel'el Ware",
				[],
				"MIL",
				"9",
				"C",
				"PF",
				"NBA2K",
				22,
				213.36,
				104.32624510000001,
				"./player-portraits/nba-1642276.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.4,
						"FG3A": 3,
						"GP": 77,
						"MIN": 22.1,
						"STL": .8,
						"BLK": 1.1
					},
					"advanced": { "USG_PCT": .174 }
				},
				[
					[
						67,
						72,
						45,
						46,
						75,
						86,
						78,
						58
					],
					78,
					82,
					89,
					"nba-official-1642276-2026-09-23",
					0
				]
			],
			[
				"nba:1642277",
				"1642277",
				null,
				"Johnny Furphy",
				[],
				"IND",
				"12",
				"SF",
				"SG",
				"NBA2K",
				21,
				203.2,
				90.718474,
				"./player-portraits/nba-1642277.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": 2,
						"GP": 35,
						"MIN": 18.4,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .125 }
				},
				[
					[
						73,
						67,
						57,
						53,
						52,
						68,
						75,
						60
					],
					72,
					77,
					68,
					"nba-official-1642277-2026-09-23",
					0
				]
			],
			[
				"nba:1642278",
				"1642278",
				null,
				"Tyler Kolek",
				[],
				"NYK",
				"13",
				"PG",
				null,
				"NBA2K",
				25,
				187.96,
				88.45051215000001,
				"./player-portraits/nba-1642278.png",
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 1.8,
						"GP": 62,
						"MIN": 11.7,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .173 }
				},
				[
					[
						75,
						60,
						82,
						63,
						44,
						51,
						78,
						66
					],
					76,
					77,
					85,
					"nba-official-1642278-2026-09-23",
					0
				]
			],
			[
				"nba:1642281",
				"1642281",
				null,
				"Jaylon Tyson",
				[],
				"CLE",
				"20",
				"SF",
				"PF",
				"NBA2K",
				23,
				198.12,
				97.52235955,
				"./player-portraits/nba-1642281.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.2,
						"FG3A": 4.5,
						"GP": 66,
						"MIN": 26.9,
						"STL": .8,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .189 }
				},
				[
					[
						74,
						68,
						66,
						61,
						58,
						46,
						78,
						67
					],
					76,
					79,
					83,
					"nba-official-1642281-2026-09-23",
					0
				]
			],
			[
				"nba:1642284",
				"1642284",
				null,
				"Alex Karaban",
				[],
				"SAC",
				"33",
				"PF",
				"SF",
				"NBA2K",
				23,
				203.2,
				99.79032140000001,
				"./player-portraits/nba-1642284.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						61,
						60,
						54,
						55,
						48,
						72,
						59
					],
					71,
					74,
					80,
					"nba-official-1642284-2026-09-23",
					0
				]
			],
			[
				"nba:1642285",
				"1642285",
				null,
				"Cam Spencer",
				[],
				"MEM",
				"24",
				"PG",
				"SG",
				"NBA2K",
				26,
				190.5,
				92.98643585,
				"./player-portraits/nba-1642285.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 4.5,
						"GP": 72,
						"MIN": 23.8,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .166 }
				},
				[
					[
						86,
						58,
						79,
						54,
						43,
						51,
						71,
						66
					],
					78,
					78,
					84,
					"nba-official-1642285-2026-09-23",
					0
				]
			],
			[
				"nba:1642345",
				"1642345",
				null,
				"Oso Ighodaro",
				[],
				"PHX",
				"11",
				"C",
				null,
				"NBA2K",
				24,
				210.82,
				106.59420695,
				"./player-portraits/nba-1642345.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 0,
						"GP": 82,
						"MIN": 22.1,
						"STL": .9,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .12 }
				},
				[
					[
						57,
						75,
						62,
						46,
						64,
						68,
						81,
						61
					],
					76,
					78,
					91,
					"nba-official-1642345-2026-09-23",
					0
				]
			],
			[
				"nba:1642346",
				"1642346",
				null,
				"Ryan Dunn",
				[],
				"PHX",
				"0",
				"PF",
				"SF",
				"NBA2K",
				23,
				200.66,
				97.97595192,
				"./player-portraits/nba-1642346.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.2,
						"FG3A": 2.4,
						"GP": 70,
						"MIN": 19.4,
						"STL": .9,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						66,
						62,
						59,
						73,
						76,
						67,
						83,
						65
					],
					75,
					78,
					87,
					"nba-official-1642346-2026-09-23",
					0
				]
			],
			[
				"nba:1642347",
				"1642347",
				null,
				"Jamal Shead",
				[],
				"TOR",
				"23",
				"PG",
				null,
				"NBA2K",
				24,
				185.42000000000002,
				90.718474,
				"./player-portraits/nba-1642347.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.1,
						"FG3A": 3.2,
						"GP": 82,
						"MIN": 22.6,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .149 }
				},
				[
					[
						69,
						52,
						86,
						71,
						46,
						43,
						83,
						72
					],
					77,
					79,
					91,
					"nba-official-1642347-2026-09-23",
					0
				]
			],
			[
				"nba:1642348",
				"1642348",
				null,
				"Justin Edwards",
				[],
				"PHI",
				"11",
				"SF",
				"PF",
				"NBA2K",
				22,
				200.66,
				98.42954429000001,
				"./player-portraits/nba-1642348.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 2.8,
						"GP": 64,
						"MIN": 15.3,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .154 }
				},
				[
					[
						78,
						66,
						65,
						65,
						53,
						43,
						79,
						60
					],
					74,
					78,
					87,
					"nba-official-1642348-2026-09-23",
					0
				]
			],
			[
				"nba:1642349",
				"1642349",
				null,
				"Ajay Mitchell",
				[],
				"OKC",
				"25",
				"SF",
				"SG",
				"NBA2K",
				24,
				193.04,
				86.1825503,
				"./player-portraits/nba-1642349.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.4,
						"FG3A": 3.1,
						"GP": 57,
						"MIN": 25.8,
						"STL": 1.2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						85,
						67,
						76,
						74,
						56,
						47,
						75,
						79
					],
					84,
					86,
					76,
					"nba-official-1642349-2026-09-23",
					0
				]
			],
			[
				"nba:1642350",
				"1642350",
				null,
				"Trevon Brazile",
				[],
				"DEN",
				null,
				"PF",
				"C",
				"NBA2K",
				23,
				208.28,
				99.79032140000001,
				"./player-portraits/nba-1642350.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						71,
						72,
						60,
						55,
						63,
						75,
						78,
						63
					],
					76,
					79,
					83,
					"nba-official-1642350-2026-09-23",
					2
				]
			],
			[
				"nba:1642352",
				"1642352",
				null,
				"Keshad Johnson",
				[],
				"MIA",
				"16",
				"PF",
				"SF",
				"NBA2K",
				25,
				198.12,
				102.05828325,
				"./player-portraits/nba-1642352.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1.4,
						"GP": 32,
						"MIN": 8.7,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						67,
						69,
						58,
						53,
						58,
						67,
						84,
						52
					],
					70,
					71,
					84,
					"nba-official-1642352-2026-09-23",
					2
				]
			],
			[
				"nba:1642353",
				"1642353",
				null,
				"Cam Christie",
				[],
				"LAC",
				"24",
				"SG",
				"SF",
				"NBA2K",
				21,
				195.58,
				86.1825503,
				"./player-portraits/nba-1642353.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": .9,
						"GP": 55,
						"MIN": 8.7,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						67,
						56,
						65,
						54,
						47,
						58,
						75,
						56
					],
					70,
					75,
					83,
					"nba-official-1642353-2026-09-23",
					0
				]
			],
			[
				"nba:1642354",
				"1642354",
				null,
				"KJ Simpson",
				[],
				"DEN",
				"25",
				"PG",
				null,
				"NBA2K",
				24,
				187.96,
				85.72895793,
				"./player-portraits/nba-1642354.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 2,
						"GP": 20,
						"MIN": 12.9,
						"STL": .8,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						68,
						55,
						79,
						64,
						42,
						50,
						77,
						64
					],
					72,
					74,
					84,
					"nba-official-1642354-2026-09-23",
					0
				]
			],
			[
				"nba:1642355",
				"1642355",
				null,
				"Bronny James",
				[],
				"LAL",
				"9",
				"PG",
				"SG",
				"NBA2K",
				21,
				187.96,
				95.2543977,
				"./player-portraits/nba-1642355.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.7,
						"FG3A": 1.4,
						"GP": 42,
						"MIN": 8.9,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .163 }
				},
				[
					[
						69,
						57,
						66,
						66,
						54,
						44,
						84,
						62
					],
					70,
					75,
					82,
					"nba-official-1642355-2026-09-23",
					0
				]
			],
			[
				"nba:1642357",
				"1642357",
				null,
				"David Jones Garcia",
				[],
				"SAS",
				"25",
				"SG",
				"PG",
				"NBA2K",
				24,
				193.04,
				95.2543977,
				"./player-portraits/nba-1642357.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": .5,
						"GP": 11,
						"MIN": 6.2,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .18 }
				},
				[
					[
						68,
						61,
						69,
						62,
						54,
						57,
						74,
						61
					],
					70,
					72,
					80,
					"nba-official-1642357-2026-09-23",
					0
				]
			],
			[
				"nba:1642358",
				"1642358",
				null,
				"AJ Johnson",
				[],
				"NOP",
				"8",
				"PG",
				"SG",
				"NBA2K",
				21,
				195.58,
				72.57477920000001,
				"./player-portraits/nba-1642358.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.7,
						"FG3A": 1.2,
						"GP": 48,
						"MIN": 9.4,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .195 }
				},
				[
					[
						68,
						53,
						75,
						46,
						43,
						48,
						73,
						56
					],
					70,
					75,
					71,
					"nba-official-1642358-2026-09-23",
					0
				]
			],
			[
				"nba:1642359",
				"1642359",
				null,
				"Pacôme Dadiet",
				[],
				"NYK",
				"4",
				"SF",
				"PF",
				"NBA2K",
				21,
				205.74,
				95.2543977,
				"./player-portraits/nba-1642359.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.7,
						"FG3A": 1.1,
						"GP": 29,
						"MIN": 4.7,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						67,
						61,
						60,
						59,
						53,
						55,
						73,
						53
					],
					69,
					74,
					81,
					"nba-official-1642359-2026-09-23",
					0
				]
			],
			[
				"nba:1642363",
				"1642363",
				null,
				"Nique Clifford",
				[],
				"SAC",
				"10",
				"SF",
				"SG",
				"NBA2K",
				24,
				195.58,
				79.37866475,
				"./player-portraits/nba-1642363.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": 3.1,
						"GP": 75,
						"MIN": 25.1,
						"STL": .9,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						72,
						64,
						67,
						58,
						50,
						50,
						80,
						61
					],
					74,
					76,
					89,
					"nba-official-1642363-2026-09-23",
					0
				]
			],
			[
				"nba:1642364",
				"1642364",
				null,
				"Jamir Watkins",
				[],
				"WAS",
				"5",
				"SF",
				"SG",
				"NBA2K",
				25,
				198.12,
				95.2543977,
				"./player-portraits/nba-1642364.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.9,
						"FG3A": 3.2,
						"GP": 50,
						"MIN": 20.6,
						"STL": 1.1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .148 }
				},
				[
					[
						72,
						66,
						66,
						66,
						63,
						59,
						81,
						60
					],
					73,
					74,
					87,
					"nba-official-1642364-2026-09-23",
					0
				]
			],
			[
				"nba:1642366",
				"1642366",
				null,
				"Quinten Post",
				[],
				"MEM",
				"21",
				"C",
				null,
				"NBA2K",
				26,
				213.36,
				107.95498406,
				"./player-portraits/nba-1642366.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.6,
						"FG3A": 4.1,
						"GP": 67,
						"MIN": 17.3,
						"STL": .4,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .183 }
				},
				[
					[
						81,
						73,
						49,
						41,
						62,
						72,
						55,
						61
					],
					75,
					75,
					85,
					"nba-official-1642366-2026-09-23",
					0
				]
			],
			[
				"nba:1642367",
				"1642367",
				null,
				"Jonathan Mogbo",
				[],
				"SAC",
				"2",
				"PF",
				"C",
				"NBA2K",
				24,
				205.74,
				102.05828325,
				"./player-portraits/nba-1642367.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.1,
						"FG3A": 0,
						"GP": 40,
						"MIN": 6.2,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .102 }
				},
				[
					[
						59,
						71,
						66,
						63,
						65,
						75,
						81,
						56
					],
					71,
					73,
					82,
					"nba-official-1642367-2026-09-23",
					0
				]
			],
			[
				"nba:1642369",
				"1642369",
				null,
				"Michael Ajayi",
				[],
				"CHA",
				null,
				"PF",
				"SF",
				"NBA2K",
				23,
				200.66,
				106.59420695,
				"./player-portraits/nba-1642369.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						59,
						66,
						58,
						57,
						59,
						79,
						74,
						50
					],
					68,
					71,
					83,
					"nba-official-1642369-2026-09-23",
					2
				]
			],
			[
				"nba:1642377",
				"1642377",
				null,
				"Jaylen Wells",
				[],
				"MEM",
				"0",
				"SF",
				"SG",
				"NBA2K",
				23,
				200.66,
				null,
				"./player-portraits/nba-1642377.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.1,
						"FG3A": 5.3,
						"GP": 69,
						"MIN": 26.4,
						"STL": .9,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .189 }
				},
				[
					[
						81,
						66,
						63,
						72,
						55,
						44,
						79,
						69
					],
					79,
					82,
					89,
					"nba-official-1642377-2026-09-23",
					6
				]
			],
			[
				"nba:1642378",
				"1642378",
				null,
				"Mark Armstrong",
				[],
				"POR",
				null,
				"SG",
				null,
				"INFERRED",
				22,
				187.96,
				81.6466266,
				"./player-portraits/nba-1642378.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						63,
						64,
						64,
						57,
						59,
						64,
						63
					],
					63,
					67,
					81,
					"nba-official-1642378-2026-09-23",
					5
				]
			],
			[
				"nba:1642382",
				"1642382",
				null,
				"Branden Carlson",
				[],
				"POR",
				"15",
				"C",
				"PF",
				"NBA2K",
				27,
				213.36,
				99.79032140000001,
				"./player-portraits/nba-1642382.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.4,
						"FG3A": 2,
						"GP": 42,
						"MIN": 11.6,
						"STL": .2,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .185 }
				},
				[
					[
						74,
						63,
						40,
						36,
						60,
						66,
						55,
						55
					],
					71,
					71,
					75,
					"nba-official-1642382-2026-09-23",
					0
				]
			],
			[
				"nba:1642383",
				"1642383",
				null,
				"Walter Clayton Jr.",
				[],
				"MEM",
				"4",
				"PG",
				"SG",
				"NBA2K",
				23,
				193.04,
				88.45051215000001,
				"./player-portraits/nba-1642383.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 3.5,
						"GP": 69,
						"MIN": 20.4,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .181 }
				},
				[
					[
						80,
						60,
						77,
						55,
						45,
						57,
						75,
						61
					],
					76,
					79,
					88,
					"nba-official-1642383-2026-09-23",
					0
				]
			],
			[
				"nba:1642384",
				"1642384",
				null,
				"Isaiah Crawford",
				[],
				"HOU",
				"27",
				"PF",
				"SF",
				"NBA2K",
				24,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1642384.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.7,
						"FG3A": .9,
						"GP": 14,
						"MIN": 6.6,
						"STL": .1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .138 }
				},
				[
					[
						68,
						64,
						50,
						52,
						51,
						57,
						69,
						49
					],
					68,
					70,
					83,
					"nba-official-1642384-2026-09-23",
					0
				]
			],
			[
				"nba:1642389",
				"1642389",
				null,
				"Zyon Pullin",
				[],
				"MIN",
				"15",
				"PG",
				"SG",
				"NBA2K",
				25,
				193.04,
				93.44002822,
				"./player-portraits/nba-1642389.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.6,
						"FG3A": .6,
						"GP": 5,
						"MIN": 8.5,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .167 }
				},
				[
					[
						69,
						52,
						73,
						55,
						45,
						41,
						73,
						57
					],
					68,
					69,
					79,
					"nba-official-1642389-2026-09-23",
					0
				]
			],
			[
				"nba:1642391",
				"1642391",
				null,
				"Ugonna Onyenso",
				[],
				"DET",
				null,
				"C",
				null,
				"NBA2K",
				21,
				210.82,
				102.05828325,
				"./player-portraits/nba-1642391.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						53,
						64,
						47,
						51,
						74,
						65,
						70,
						54
					],
					69,
					74,
					80,
					"nba-official-1642391-2026-09-23",
					0
				]
			],
			[
				"nba:1642392",
				"1642392",
				null,
				"Jameer Nelson Jr.",
				[],
				"PHI",
				null,
				"SG",
				null,
				"INFERRED",
				25,
				185.42000000000002,
				86.1825503,
				"./player-portraits/nba-1642392.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						63,
						64,
						64,
						57,
						59,
						64,
						63
					],
					63,
					64,
					73,
					"nba-official-1642392-2026-09-23",
					5
				]
			],
			[
				"nba:1642394",
				"1642394",
				null,
				"Baba Miller",
				[],
				"LAC",
				null,
				"PF",
				"C",
				"NBA2K",
				22,
				210.82,
				92.53284348000001,
				"./player-portraits/nba-1642394.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						71,
						61,
						62,
						60,
						68,
						73,
						59
					],
					73,
					77,
					80,
					"nba-official-1642394-2026-09-23",
					0
				]
			],
			[
				"nba:1642396",
				"1642396",
				null,
				"Blake Hinson",
				[],
				"UTA",
				"2",
				"PF",
				"SF",
				"NBA2K",
				26,
				203.2,
				104.32624510000001,
				"./player-portraits/nba-1642396.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.2,
						"FG3A": 5.6,
						"GP": 14,
						"MIN": 20.4,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .175 }
				},
				[
					[
						74,
						61,
						59,
						45,
						45,
						46,
						66,
						57
					],
					71,
					71,
					79,
					"nba-official-1642396-2026-09-23",
					0
				]
			],
			[
				"nba:1642400",
				"1642400",
				null,
				"Tristan Enaruna",
				[],
				"CLE",
				"21",
				"SF",
				"SG",
				"NBA2K",
				25,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1642400.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": 1.1,
						"GP": 9,
						"MIN": 9.5,
						"STL": .6,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						63,
						60,
						66,
						66,
						49,
						53,
						77,
						57
					],
					68,
					69,
					84,
					"nba-official-1642400-2026-09-23",
					0
				]
			],
			[
				"nba:1642402",
				"1642402",
				null,
				"Enrique Freeman",
				[],
				"MIN",
				"25",
				"PF",
				"C",
				"NBA2K",
				26,
				205.74,
				99.79032140000001,
				"./player-portraits/nba-1642402.png",
				"2026-27",
				{
					"base": {
						"FGA": 2,
						"FG3A": 1,
						"GP": 4,
						"MIN": 9.3,
						"STL": .5,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .113 }
				},
				[
					[
						58,
						70,
						56,
						57,
						62,
						51,
						78,
						51
					],
					69,
					69,
					84,
					"nba-official-1642402-2026-09-23",
					7
				]
			],
			[
				"nba:1642403",
				"1642403",
				null,
				"Isaac Jones",
				[],
				"DET",
				"3",
				"PF",
				"C",
				"NBA2K",
				26,
				203.2,
				111.13013065000001,
				"./player-portraits/nba-1642403.png",
				"2026-27",
				{
					"base": {
						"FGA": 1,
						"FG3A": .3,
						"GP": 7,
						"MIN": 5.1,
						"STL": 0,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .119 }
				},
				[
					[
						57,
						70,
						48,
						50,
						64,
						65,
						75,
						51
					],
					70,
					70,
					83,
					"nba-official-1642403-2026-09-23",
					0
				]
			],
			[
				"nba:1642404",
				"1642404",
				null,
				"Chaz Lanier",
				[],
				"DET",
				"20",
				"SG",
				"SF",
				"NBA2K",
				24,
				190.5,
				93.44002822,
				"./player-portraits/nba-1642404.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.6,
						"FG3A": 2,
						"GP": 34,
						"MIN": 7.7,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .147 }
				},
				[
					[
						70,
						60,
						62,
						50,
						41,
						45,
						79,
						50
					],
					68,
					70,
					84,
					"nba-official-1642404-2026-09-23",
					0
				]
			],
			[
				"nba:1642419",
				"1642419",
				null,
				"Jamison Battle",
				[],
				"TOR",
				"77",
				"SF",
				"PF",
				"NBA2K",
				25,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1642419.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": 1.4,
						"GP": 61,
						"MIN": 8.5,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .135 }
				},
				[
					[
						84,
						66,
						51,
						51,
						49,
						42,
						65,
						58
					],
					75,
					76,
					83,
					"nba-official-1642419-2026-09-23",
					0
				]
			],
			[
				"nba:1642434",
				"1642434",
				null,
				"Riley Minix",
				[],
				"CLE",
				"12",
				"PF",
				"SF",
				"NBA2K",
				26,
				200.66,
				104.32624510000001,
				"./player-portraits/nba-1642434.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.6,
						"FG3A": 1.3,
						"GP": 9,
						"MIN": 6.5,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .176 }
				},
				[
					[
						67,
						59,
						51,
						58,
						53,
						61,
						67,
						52
					],
					68,
					68,
					83,
					"nba-official-1642434-2026-09-23",
					0
				]
			],
			[
				"nba:1642449",
				"1642449",
				null,
				"Tolu Smith",
				[],
				"DET",
				"35",
				"C",
				null,
				"NBA2K",
				26,
				210.82,
				null,
				"./player-portraits/nba-1642449.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": 0,
						"GP": 15,
						"MIN": 9.2,
						"STL": .1,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .177 }
				},
				[
					[
						49,
						68,
						41,
						42,
						62,
						70,
						63,
						50
					],
					68,
					68,
					84,
					"nba-official-1642449-2026-09-23",
					6
				]
			],
			[
				"nba:1642450",
				"1642450",
				null,
				"Daniss Jenkins",
				[],
				"DET",
				"24",
				"PG",
				"SG",
				"NBA2K",
				25,
				193.04,
				74.84274105,
				"./player-portraits/nba-1642450.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.9,
						"FG3A": 2.7,
						"GP": 72,
						"MIN": 20.2,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .209 }
				},
				[
					[
						81,
						57,
						80,
						65,
						44,
						47,
						72,
						73
					],
					80,
					81,
					86,
					"nba-official-1642450-2026-09-23",
					0
				]
			],
			[
				"nba:1642461",
				"1642461",
				null,
				"Spencer Jones",
				[],
				"DEN",
				"21",
				"SF",
				"PF",
				"NBA2K",
				25,
				200.66,
				102.05828325,
				"./player-portraits/nba-1642461.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.1,
						"FG3A": 2.3,
						"GP": 64,
						"MIN": 22.1,
						"STL": .8,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .097 }
				},
				[
					[
						75,
						64,
						55,
						54,
						61,
						49,
						70,
						62
					],
					73,
					74,
					82,
					"nba-official-1642461-2026-09-23",
					0
				]
			],
			[
				"nba:1642481",
				"1642481",
				null,
				"Jamarion Sharp",
				[],
				"LAC",
				"33",
				"C",
				null,
				"NBA2K",
				25,
				226.06,
				106.59420695,
				"./player-portraits/nba-1642481.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						38,
						59,
						31,
						40,
						70,
						69,
						47,
						51
					],
					67,
					68,
					65,
					"nba-official-1642481-2026-09-23",
					2
				]
			],
			[
				"nba:1642484",
				"1642484",
				null,
				"RayJ Dennis",
				[],
				"ATL",
				"00",
				"PG",
				null,
				"NBA2K",
				25,
				185.42000000000002,
				81.6466266,
				"./player-portraits/nba-1642484.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.9,
						"FG3A": 2.6,
						"GP": 17,
						"MIN": 12.1,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .195 }
				},
				[
					[
						70,
						53,
						75,
						62,
						45,
						40,
						74,
						60
					],
					69,
					70,
					84,
					"nba-official-1642484-2026-09-23",
					2
				]
			],
			[
				"nba:1642502",
				"1642502",
				null,
				"Malevy Leons",
				[],
				"GSW",
				"33",
				"PF",
				"C",
				"NBA2K",
				27,
				205.74,
				95.2543977,
				"./player-portraits/nba-1642502.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": .6,
						"GP": 25,
						"MIN": 11.1,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .137 }
				},
				[
					[
						64,
						62,
						48,
						68,
						69,
						60,
						68,
						54
					],
					69,
					69,
					78,
					"nba-official-1642502-2026-09-23",
					2
				]
			],
			[
				"nba:1642504",
				"1642504",
				null,
				"Cormac Ryan",
				[],
				"MIL",
				"30",
				"SG",
				"SF",
				"NBA2K",
				27,
				195.58,
				92.98643585,
				"./player-portraits/nba-1642504.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.3,
						"FG3A": 5.4,
						"GP": 11,
						"MIN": 24.6,
						"STL": 1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .206 }
				},
				[
					[
						77,
						59,
						63,
						59,
						51,
						36,
						69,
						62
					],
					70,
					70,
					78,
					"nba-official-1642504-2026-09-23",
					0
				]
			],
			[
				"nba:1642530",
				"1642530",
				null,
				"Yuki Kawamura",
				[],
				"LAC",
				"8",
				"PG",
				null,
				"NBA2K",
				25,
				170.18,
				72.12118683,
				"./player-portraits/nba-1642530.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": 2.1,
						"GP": 18,
						"MIN": 11.6,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .133 }
				},
				[
					[
						74,
						44,
						83,
						50,
						33,
						49,
						73,
						58
					],
					70,
					71,
					82,
					"nba-official-1642530-2026-09-23",
					2
				]
			],
			[
				"nba:1642843",
				"1642843",
				null,
				"Cooper Flagg",
				[],
				"DAL",
				"32",
				"SF",
				"PG",
				"NBA2K",
				19,
				205.74,
				92.98643585,
				"./player-portraits/nba-1642843.png",
				"2026-27",
				{
					"base": {
						"FGA": 17.1,
						"FG3A": 3.5,
						"GP": 70,
						"MIN": 33.5,
						"STL": 1.2,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .264 }
				},
				[
					[
						84,
						82,
						77,
						82,
						75,
						61,
						83,
						80
					],
					90,
					97,
					91,
					"nba-official-1642843-2026-09-23",
					0
				]
			],
			[
				"nba:1642844",
				"1642844",
				null,
				"Dylan Harper",
				[],
				"SAS",
				"2",
				"PG",
				"SG",
				"NBA2K",
				20,
				195.58,
				97.52235955,
				"./player-portraits/nba-1642844.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.5,
						"FG3A": 2.6,
						"GP": 69,
						"MIN": 22.6,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .211 }
				},
				[
					[
						85,
						70,
						84,
						68,
						54,
						55,
						83,
						80
					],
					86,
					92,
					85,
					"nba-official-1642844-2026-09-23",
					0
				]
			],
			[
				"nba:1642845",
				"1642845",
				null,
				"VJ Edgecombe",
				[],
				"PHI",
				"77",
				"SG",
				"PG",
				"NBA2K",
				21,
				193.04,
				86.1825503,
				"./player-portraits/nba-1642845.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.7,
						"FG3A": 5.6,
						"GP": 75,
						"MIN": 35,
						"STL": 1.4,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						81,
						68,
						78,
						76,
						60,
						59,
						83,
						77
					],
					83,
					88,
					93,
					"nba-official-1642845-2026-09-23",
					0
				]
			],
			[
				"nba:1642846",
				"1642846",
				null,
				"Ace Bailey",
				[],
				"UTA",
				"19",
				"SF",
				"PF",
				"NBA2K",
				20,
				205.74,
				90.718474,
				"./player-portraits/nba-1642846.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.4,
						"FG3A": 5.5,
						"GP": 72,
						"MIN": 27.6,
						"STL": .8,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .21 }
				},
				[
					[
						80,
						73,
						66,
						61,
						65,
						63,
						80,
						70
					],
					79,
					85,
					89,
					"nba-official-1642846-2026-09-23",
					0
				]
			],
			[
				"nba:1642847",
				"1642847",
				null,
				"Jeremiah Fears",
				[],
				"NOP",
				"0",
				"PG",
				"SG",
				"NBA2K",
				19,
				190.5,
				86.1825503,
				"./player-portraits/nba-1642847.png",
				"2026-27",
				{
					"base": {
						"FGA": 12.3,
						"FG3A": 3.7,
						"GP": 82,
						"MIN": 25.8,
						"STL": 1.2,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .245 }
				},
				[
					[
						76,
						62,
						82,
						58,
						51,
						56,
						80,
						70
					],
					80,
					87,
					94,
					"nba-official-1642847-2026-09-23",
					0
				]
			],
			[
				"nba:1642848",
				"1642848",
				null,
				"Tre Johnson",
				[],
				"WAS",
				"12",
				"SG",
				null,
				"NBA2K",
				20,
				195.58,
				86.1825503,
				"./player-portraits/nba-1642848.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.8,
						"FG3A": 5.4,
						"GP": 60,
						"MIN": 24,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .22 }
				},
				[
					[
						80,
						67,
						68,
						57,
						46,
						40,
						78,
						63
					],
					77,
					83,
					81,
					"nba-official-1642848-2026-09-23",
					0
				]
			],
			[
				"nba:1642849",
				"1642849",
				null,
				"Nolan Traore",
				[],
				"BKN",
				"13",
				"PG",
				"SG",
				"NBA2K",
				20,
				190.5,
				83.91458845000001,
				"./player-portraits/nba-1642849.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.6,
						"FG3A": 3.4,
						"GP": 56,
						"MIN": 22.2,
						"STL": .8,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .224 }
				},
				[
					[
						75,
						67,
						81,
						62,
						52,
						40,
						79,
						66
					],
					78,
					84,
					88,
					"nba-official-1642849-2026-09-23",
					0
				]
			],
			[
				"nba:1642850",
				"1642850",
				null,
				"Thomas Sorber",
				[],
				"OKC",
				"12",
				"C",
				null,
				"NBA2K",
				20,
				205.74,
				113.3980925,
				"./player-portraits/nba-1642850.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						62,
						72,
						63,
						60,
						69,
						69,
						73,
						59
					],
					71,
					77,
					43,
					"nba-official-1642850-2026-09-23",
					0
				]
			],
			[
				"nba:1642851",
				"1642851",
				null,
				"Kon Knueppel",
				[],
				"CHA",
				"7",
				"SG",
				"SF",
				"NBA2K",
				21,
				198.12,
				97.52235955,
				"./player-portraits/nba-1642851.png",
				"2026-27",
				{
					"base": {
						"FGA": 13.4,
						"FG3A": 7.9,
						"GP": 81,
						"MIN": 31.5,
						"STL": .7,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .216 }
				},
				[
					[
						87,
						65,
						72,
						62,
						53,
						56,
						76,
						76
					],
					84,
					89,
					96,
					"nba-official-1642851-2026-09-23",
					0
				]
			],
			[
				"nba:1642852",
				"1642852",
				null,
				"Derik Queen",
				[],
				"NOP",
				"22",
				"C",
				"PF",
				"NBA2K",
				21,
				205.74,
				113.3980925,
				"./player-portraits/nba-1642852.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.2,
						"FG3A": 1.1,
						"GP": 81,
						"MIN": 25,
						"STL": 1,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .214 }
				},
				[
					[
						76,
						78,
						71,
						58,
						71,
						78,
						68,
						70
					],
					79,
					84,
					94,
					"nba-official-1642852-2026-09-23",
					0
				]
			],
			[
				"nba:1642853",
				"1642853",
				null,
				"Rasheer Fleming",
				[],
				"PHX",
				"20",
				"PF",
				"C",
				"NBA2K",
				22,
				205.74,
				108.8621688,
				"./player-portraits/nba-1642853.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.9,
						"FG3A": 2.4,
						"GP": 55,
						"MIN": 12.2,
						"STL": .4,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						71,
						68,
						54,
						50,
						68,
						59,
						77,
						62
					],
					73,
					77,
					85,
					"nba-official-1642853-2026-09-23",
					0
				]
			],
			[
				"nba:1642854",
				"1642854",
				null,
				"Asa Newell",
				[],
				"ATL",
				"14",
				"PF",
				"C",
				"NBA2K",
				20,
				208.28,
				99.79032140000001,
				"./player-portraits/nba-1642854.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.8,
						"FG3A": 1.7,
						"GP": 44,
						"MIN": 11.4,
						"STL": .4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						71,
						75,
						57,
						62,
						66,
						58,
						77,
						61
					],
					73,
					79,
					85,
					"nba-official-1642854-2026-09-23",
					0
				]
			],
			[
				"nba:1642855",
				"1642855",
				null,
				"Noa Essengue",
				[],
				"CHI",
				"24",
				"SF",
				"PF",
				"NBA2K",
				19,
				203.2,
				87.99691978,
				"./player-portraits/nba-1642855.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.5,
						"FG3A": 1,
						"GP": 2,
						"MIN": 3,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .188 }
				},
				[
					[
						66,
						67,
						64,
						58,
						57,
						65,
						79,
						58
					],
					73,
					80,
					48,
					"nba-official-1642855-2026-09-23",
					0
				]
			],
			[
				"nba:1642856",
				"1642856",
				null,
				"Egor Dëmin",
				[],
				"BKN",
				"8",
				"SG",
				"PG",
				"NBA2K",
				20,
				203.2,
				90.718474,
				"./player-portraits/nba-1642856.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.6,
						"FG3A": 6.2,
						"GP": 52,
						"MIN": 25.2,
						"STL": .8,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .182 }
				},
				[
					[
						76,
						69,
						81,
						60,
						53,
						41,
						76,
						71
					],
					77,
					83,
					78,
					"nba-official-1642856-2026-09-23",
					0
				]
			],
			[
				"nba:1642857",
				"1642857",
				null,
				"Kasparas Jakučionis",
				[],
				"MIL",
				"25",
				"SG",
				"PG",
				"NBA2K",
				20,
				195.58,
				90.718474,
				"./player-portraits/nba-1642857.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.9,
						"GP": 53,
						"MIN": 17.8,
						"STL": .6,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .129 }
				},
				[
					[
						74,
						61,
						82,
						63,
						54,
						47,
						80,
						70
					],
					75,
					81,
					84,
					"nba-official-1642857-2026-09-23",
					0
				]
			],
			[
				"nba:1642859",
				"1642859",
				null,
				"Jase Richardson",
				[],
				"ORL",
				"11",
				"PG",
				"SG",
				"NBA2K",
				20,
				185.42000000000002,
				81.6466266,
				"./player-portraits/nba-1642859.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.5,
						"FG3A": 1.5,
						"GP": 54,
						"MIN": 10.9,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						76,
						66,
						73,
						60,
						53,
						41,
						79,
						64
					],
					73,
					79,
					84,
					"nba-official-1642859-2026-09-23",
					0
				]
			],
			[
				"nba:1642860",
				"1642860",
				null,
				"Will Riley",
				[],
				"WAS",
				"27",
				"SF",
				"SG",
				"NBA2K",
				20,
				205.74,
				81.6466266,
				"./player-portraits/nba-1642860.png",
				"2026-27",
				{
					"base": {
						"FGA": 8.4,
						"FG3A": 3.3,
						"GP": 74,
						"MIN": 22.1,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						68,
						68,
						65,
						57,
						54,
						38,
						74,
						62
					],
					74,
					80,
					92,
					"nba-official-1642860-2026-09-23",
					0
				]
			],
			[
				"nba:1642862",
				"1642862",
				null,
				"Liam McNeeley",
				[],
				"CHA",
				"33",
				"SF",
				"SG",
				"NBA2K",
				20,
				200.66,
				95.2543977,
				"./player-portraits/nba-1642862.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": 1.9,
						"GP": 31,
						"MIN": 11.9,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .144 }
				},
				[
					[
						71,
						53,
						66,
						55,
						48,
						58,
						74,
						58
					],
					71,
					77,
					79,
					"nba-official-1642862-2026-09-23",
					0
				]
			],
			[
				"nba:1642863",
				"1642863",
				null,
				"Khaman Maluach",
				[],
				"PHX",
				"10",
				"C",
				null,
				"NBA2K",
				20,
				215.9,
				113.3980925,
				"./player-portraits/nba-1642863.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": .5,
						"GP": 46,
						"MIN": 8.9,
						"STL": .1,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						66,
						70,
						45,
						61,
						80,
						83,
						68,
						64
					],
					76,
					82,
					85,
					"nba-official-1642863-2026-09-23",
					0
				]
			],
			[
				"nba:1642864",
				"1642864",
				null,
				"Hugo González",
				[],
				"BOS",
				"28",
				"SG",
				"SF",
				"NBA2K",
				20,
				198.12,
				90.718474,
				"./player-portraits/nba-1642864.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1.6,
						"GP": 74,
						"MIN": 14.6,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .114 }
				},
				[
					[
						75,
						66,
						61,
						71,
						61,
						58,
						78,
						72
					],
					75,
					81,
					88,
					"nba-official-1642864-2026-09-23",
					0
				]
			],
			[
				"nba:1642865",
				"1642865",
				null,
				"Yaxel Lendeborg",
				[],
				"GSW",
				"1",
				"PF",
				"SF",
				"NBA2K",
				23,
				205.74,
				113.3980925,
				"./player-portraits/nba-1642865.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						85,
						76,
						73,
						60,
						65,
						67,
						77,
						73
					],
					83,
					86,
					80,
					"nba-official-1642865-2026-09-23",
					0
				]
			],
			[
				"nba:1642866",
				"1642866",
				null,
				"Joan Beringer",
				[],
				"MIN",
				"19",
				"C",
				null,
				"NBA2K",
				19,
				210.82,
				104.32624510000001,
				"./player-portraits/nba-1642866.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": 0,
						"GP": 40,
						"MIN": 7.9,
						"STL": .2,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .156 }
				},
				[
					[
						54,
						70,
						44,
						44,
						71,
						85,
						73,
						57
					],
					76,
					83,
					85,
					"nba-official-1642866-2026-09-23",
					0
				]
			],
			[
				"nba:1642867",
				"1642867",
				null,
				"Collin Murray-Boyles",
				[],
				"TOR",
				"30",
				"C",
				"PF",
				"NBA2K",
				21,
				200.66,
				111.13013065000001,
				"./player-portraits/nba-1642867.png",
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": .9,
						"GP": 57,
						"MIN": 21.9,
						"STL": .9,
						"BLK": .9
					},
					"advanced": { "USG_PCT": .15 }
				},
				[
					[
						73,
						76,
						66,
						70,
						73,
						67,
						83,
						69
					],
					80,
					85,
					78,
					"nba-official-1642867-2026-09-23",
					0
				]
			],
			[
				"nba:1642868",
				"1642868",
				null,
				"Carter Bryant",
				[],
				"SAS",
				"11",
				"SF",
				"PF",
				"NBA2K",
				20,
				198.12,
				99.79032140000001,
				"./player-portraits/nba-1642868.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.7,
						"FG3A": 2.2,
						"GP": 71,
						"MIN": 11.5,
						"STL": .2,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .158 }
				},
				[
					[
						68,
						62,
						62,
						73,
						67,
						39,
						83,
						67
					],
					75,
					81,
					87,
					"nba-official-1642868-2026-09-23",
					0
				]
			],
			[
				"nba:1642869",
				"1642869",
				null,
				"Noah Penda",
				[],
				"ORL",
				"93",
				"PF",
				"SF",
				"NBA2K",
				21,
				200.66,
				97.52235955,
				"./player-portraits/nba-1642869.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.4,
						"FG3A": 1.6,
						"GP": 59,
						"MIN": 12.8,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .14 }
				},
				[
					[
						68,
						62,
						64,
						68,
						69,
						71,
						76,
						65
					],
					73,
					78,
					87,
					"nba-official-1642869-2026-09-23",
					0
				]
			],
			[
				"nba:1642870",
				"1642870",
				null,
				"Milos Uzan",
				[],
				"BOS",
				null,
				"SG",
				null,
				"INFERRED",
				23,
				190.5,
				79.37866475,
				"./player-portraits/nba-1642870.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						64,
						60,
						61,
						61,
						54,
						56,
						61,
						60
					],
					60,
					63,
					60,
					"nba-official-1642870-2026-09-23",
					5
				]
			],
			[
				"nba:1642873",
				"1642873",
				null,
				"Amari Williams",
				[],
				"BOS",
				"77",
				"C",
				null,
				"NBA2K",
				24,
				210.82,
				113.3980925,
				"./player-portraits/nba-1642873.png",
				"2026-27",
				{
					"base": {
						"FGA": .9,
						"FG3A": 0,
						"GP": 22,
						"MIN": 6.6,
						"STL": .1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .103 }
				},
				[
					[
						55,
						67,
						64,
						56,
						68,
						60,
						74,
						57
					],
					69,
					71,
					84,
					"nba-official-1642873-2026-09-23",
					0
				]
			],
			[
				"nba:1642874",
				"1642874",
				null,
				"Danny Wolf",
				[],
				"BKN",
				"2",
				"PF",
				"SF",
				"NBA2K",
				22,
				210.82,
				113.3980925,
				"./player-portraits/nba-1642874.png",
				"2026-27",
				{
					"base": {
						"FGA": 7.7,
						"FG3A": 3.7,
						"GP": 57,
						"MIN": 20.8,
						"STL": .5,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .201 }
				},
				[
					[
						76,
						71,
						64,
						48,
						56,
						73,
						65,
						62
					],
					75,
					79,
					82,
					"nba-official-1642874-2026-09-23",
					0
				]
			],
			[
				"nba:1642875",
				"1642875",
				null,
				"Maxime Raynaud",
				[],
				"SAC",
				"42",
				"C",
				null,
				"NBA2K",
				23,
				215.9,
				113.3980925,
				"./player-portraits/nba-1642875.png",
				"2026-27",
				{
					"base": {
						"FGA": 9.1,
						"FG3A": 1,
						"GP": 74,
						"MIN": 26.5,
						"STL": .5,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						81,
						79,
						48,
						41,
						58,
						78,
						70,
						62
					],
					79,
					82,
					93,
					"nba-official-1642875-2026-09-23",
					0
				]
			],
			[
				"nba:1642876",
				"1642876",
				null,
				"Adou Thiero",
				[],
				"LAL",
				"1",
				"SF",
				"PF",
				"NBA2K",
				22,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1642876.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.2,
						"FG3A": .1,
						"GP": 25,
						"MIN": 6,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .143 }
				},
				[
					[
						59,
						64,
						54,
						64,
						58,
						59,
						81,
						46
					],
					70,
					74,
					66,
					"nba-official-1642876-2026-09-23",
					0
				]
			],
			[
				"nba:1642877",
				"1642877",
				null,
				"Micah Peavy",
				[],
				"MEM",
				"14",
				"SF",
				"PF",
				"NBA2K",
				25,
				200.66,
				97.52235955,
				"./player-portraits/nba-1642877.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 1.8,
						"GP": 61,
						"MIN": 15,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .135 }
				},
				[
					[
						66,
						62,
						67,
						63,
						58,
						60,
						77,
						62
					],
					71,
					72,
					85,
					"nba-official-1642877-2026-09-23",
					0
				]
			],
			[
				"nba:1642878",
				"1642878",
				null,
				"Tyrese Proctor",
				[],
				"CLE",
				"24",
				"PG",
				"SG",
				"NBA2K",
				22,
				193.04,
				83.91458845000001,
				"./player-portraits/nba-1642878.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.6,
						"GP": 50,
						"MIN": 10.9,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .214 }
				},
				[
					[
						82,
						66,
						80,
						53,
						43,
						56,
						77,
						66
					],
					77,
					81,
					80,
					"nba-official-1642878-2026-09-23",
					0
				]
			],
			[
				"nba:1642879",
				"1642879",
				null,
				"Ben Saraf",
				[],
				"BKN",
				"77",
				"PG",
				"SG",
				"NBA2K",
				20,
				198.12,
				90.718474,
				"./player-portraits/nba-1642879.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.9,
						"FG3A": 2,
						"GP": 44,
						"MIN": 20.8,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .202 }
				},
				[
					[
						72,
						56,
						80,
						59,
						46,
						43,
						73,
						64
					],
					73,
					79,
					84,
					"nba-official-1642879-2026-09-23",
					0
				]
			],
			[
				"nba:1642880",
				"1642880",
				null,
				"Kam Jones",
				[],
				"MIL",
				"7",
				"PG",
				"SG",
				"NBA2K",
				24,
				193.04,
				90.718474,
				"./player-portraits/nba-1642880.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.6,
						"FG3A": 2,
						"GP": 37,
						"MIN": 16.7,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .141 }
				},
				[
					[
						74,
						61,
						78,
						53,
						38,
						41,
						73,
						63
					],
					72,
					74,
					72,
					"nba-official-1642880-2026-09-23",
					0
				]
			],
			[
				"nba:1642881",
				"1642881",
				null,
				"Bogoljub Marković",
				[],
				"MIL",
				"23",
				"PF",
				"C",
				"NBA2K",
				21,
				210.82,
				95.2543977,
				"./player-portraits/nba-1642881.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						69,
						67,
						54,
						45,
						55,
						63,
						66,
						51
					],
					69,
					74,
					80,
					"nba-official-1642881-2026-09-23",
					0
				]
			],
			[
				"nba:1642883",
				"1642883",
				null,
				"Sion James",
				[],
				"CHA",
				"4",
				"SG",
				"SF",
				"NBA2K",
				23,
				195.58,
				99.79032140000001,
				"./player-portraits/nba-1642883.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.5,
						"FG3A": 2.9,
						"GP": 82,
						"MIN": 22.5,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .109 }
				},
				[
					[
						68,
						62,
						70,
						65,
						59,
						53,
						83,
						66
					],
					73,
					76,
					93,
					"nba-official-1642883-2026-09-23",
					0
				]
			],
			[
				"nba:1642884",
				"1642884",
				null,
				"Vladislav Goldin",
				[],
				"MIA",
				"50",
				"C",
				null,
				"NBA2K",
				25,
				213.36,
				113.3980925,
				"./player-portraits/nba-1642884.png",
				"2026-27",
				{
					"base": {
						"FGA": .4,
						"FG3A": 0,
						"GP": 9,
						"MIN": 2.7,
						"STL": 0,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .101 }
				},
				[
					[
						64,
						66,
						48,
						46,
						65,
						66,
						55,
						55
					],
					68,
					69,
					83,
					"nba-official-1642884-2026-09-23",
					2
				]
			],
			[
				"nba:1642885",
				"1642885",
				null,
				"Mohamed Diawara",
				[],
				"NYK",
				"51",
				"PF",
				"SF",
				"NBA2K",
				21,
				205.74,
				102.05828325,
				"./player-portraits/nba-1642885.png",
				"2026-27",
				{
					"base": {
						"FGA": 3.1,
						"FG3A": 1.9,
						"GP": 69,
						"MIN": 9.2,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .169 }
				},
				[
					[
						76,
						71,
						54,
						54,
						60,
						57,
						77,
						58
					],
					72,
					77,
					85,
					"nba-official-1642885-2026-09-23",
					2
				]
			],
			[
				"nba:1642886",
				"1642886",
				null,
				"Koby Brea",
				[],
				"PHX",
				"14",
				"SG",
				"SF",
				"NBA2K",
				23,
				195.58,
				97.52235955,
				"./player-portraits/nba-1642886.png",
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 2.5,
						"GP": 12,
						"MIN": 7,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .203 }
				},
				[
					[
						73,
						57,
						62,
						54,
						50,
						51,
						70,
						58
					],
					68,
					71,
					82,
					"nba-official-1642886-2026-09-23",
					2
				]
			],
			[
				"nba:1642889",
				"1642889",
				null,
				"Labaron Philon",
				[],
				"PHI",
				"00",
				"PG",
				"SG",
				"NBA2K",
				20,
				193.04,
				80.28584949,
				"./player-portraits/nba-1642889.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						70,
						63,
						82,
						61,
						44,
						44,
						76,
						59
					],
					71,
					77,
					80,
					"nba-official-1642889-2026-09-23",
					0
				]
			],
			[
				"nba:1642892",
				"1642892",
				null,
				"Bennett Stirtz",
				[],
				"OKC",
				"14",
				"PG",
				"SG",
				"NBA2K",
				22,
				193.04,
				81.6466266,
				"./player-portraits/nba-1642892.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						81,
						53,
						75,
						56,
						42,
						36,
						69,
						65
					],
					75,
					79,
					80,
					"nba-official-1642892-2026-09-23",
					0
				]
			],
			[
				"nba:1642893",
				"1642893",
				null,
				"Alex Toohey",
				[],
				"GSW",
				"22",
				"SF",
				null,
				"INFERRED",
				22,
				203.2,
				101.15109851000001,
				"./player-portraits/nba-1642893.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						62,
						62,
						60,
						62,
						60,
						61,
						61,
						61
					],
					61,
					65,
					67,
					"nba-official-1642893-2026-09-23",
					5
				]
			],
			[
				"nba:1642905",
				"1642905",
				null,
				"Yang Hansen",
				[],
				"POR",
				"16",
				"C",
				null,
				"NBA2K",
				21,
				215.9,
				122.4699399,
				"./player-portraits/nba-1642905.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1,
						"GP": 43,
						"MIN": 7,
						"STL": .1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						64,
						66,
						51,
						46,
						65,
						62,
						59,
						62
					],
					70,
					75,
					85,
					"nba-official-1642905-2026-09-23",
					0
				]
			],
			[
				"nba:1642907",
				"1642907",
				null,
				"Cedric Coward",
				[],
				"MEM",
				"23",
				"SG",
				"SF",
				"NBA2K",
				23,
				195.58,
				93.44002822,
				"./player-portraits/nba-1642907.png",
				"2026-27",
				{
					"base": {
						"FGA": 10.5,
						"FG3A": 4.4,
						"GP": 62,
						"MIN": 25.8,
						"STL": .6,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .207 }
				},
				[
					[
						80,
						68,
						72,
						70,
						58,
						75,
						82,
						72
					],
					82,
					85,
					84,
					"nba-official-1642907-2026-09-23",
					0
				]
			],
			[
				"nba:1642910",
				"1642910",
				null,
				"John Tonje",
				[],
				"POR",
				"8",
				"SF",
				"SG",
				"NBA2K",
				25,
				193.04,
				98.88313666,
				"./player-portraits/nba-1642910.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1.7,
						"GP": 6,
						"MIN": 7,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .157 }
				},
				[
					[
						72,
						62,
						59,
						53,
						48,
						50,
						74,
						51
					],
					69,
					70,
					83,
					"nba-official-1642910-2026-09-23",
					0
				]
			],
			[
				"nba:1642911",
				"1642911",
				null,
				"Rocco Zikarsky",
				[],
				"MIN",
				"44",
				"C",
				null,
				"NBA2K",
				20,
				220.98,
				102.96546799000001,
				"./player-portraits/nba-1642911.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.6,
						"FG3A": 0,
						"GP": 5,
						"MIN": 7.3,
						"STL": 0,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						51,
						63,
						41,
						51,
						67,
						70,
						57,
						54
					],
					68,
					74,
					83,
					"nba-official-1642911-2026-09-23",
					0
				]
			],
			[
				"nba:1642912",
				"1642912",
				null,
				"Isaiah Evans",
				[],
				"MIN",
				"33",
				"SG",
				"SF",
				"NBA2K",
				20,
				198.12,
				79.37866475,
				"./player-portraits/nba-1642912.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						72,
						59,
						65,
						56,
						48,
						37,
						76,
						57
					],
					70,
					76,
					84,
					"nba-official-1642912-2026-09-23",
					0
				]
			],
			[
				"nba:1642914",
				"1642914",
				null,
				"Javon Small",
				[],
				"MEM",
				"10",
				"PG",
				"SG",
				"NBA2K",
				23,
				185.42000000000002,
				86.1825503,
				"./player-portraits/nba-1642914.png",
				"2026-27",
				{
					"base": {
						"FGA": 7,
						"FG3A": 3.5,
						"GP": 41,
						"MIN": 20.2,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .183 }
				},
				[
					[
						81,
						60,
						78,
						52,
						46,
						44,
						81,
						67
					],
					76,
					79,
					73,
					"nba-official-1642914-2026-09-23",
					2
				]
			],
			[
				"nba:1642918",
				"1642918",
				null,
				"Alijah Martin",
				[],
				"TOR",
				"55",
				"SG",
				"PG",
				"NBA2K",
				24,
				187.96,
				95.2543977,
				"./player-portraits/nba-1642918.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.2,
						"FG3A": .9,
						"GP": 23,
						"MIN": 6.3,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .185 }
				},
				[
					[
						76,
						62,
						66,
						71,
						57,
						56,
						82,
						67
					],
					73,
					75,
					84,
					"nba-official-1642918-2026-09-23",
					0
				]
			],
			[
				"nba:1642920",
				"1642920",
				null,
				"Kobe Sanders",
				[],
				"LAC",
				"4",
				"PF",
				"SF",
				"NBA2K",
				24,
				203.2,
				93.89362059,
				"./player-portraits/nba-1642920.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.6,
						"FG3A": 2.9,
						"GP": 68,
						"MIN": 19.9,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .155 }
				},
				[
					[
						77,
						71,
						73,
						52,
						44,
						48,
						74,
						62
					],
					75,
					77,
					86,
					"nba-official-1642920-2026-09-23",
					0
				]
			],
			[
				"nba:1642923",
				"1642923",
				null,
				"Otega Oweh",
				[],
				"OKC",
				"13",
				"SG",
				"SF",
				"NBA2K",
				23,
				193.04,
				97.52235955,
				"./player-portraits/nba-1642923.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						69,
						62,
						65,
						54,
						43,
						79,
						58
					],
					69,
					72,
					80,
					"nba-official-1642923-2026-09-23",
					7
				]
			],
			[
				"nba:1642926",
				"1642926",
				null,
				"Tamar Bates",
				[],
				"UTA",
				"7",
				"SG",
				"SF",
				"NBA2K",
				23,
				193.04,
				88.45051215000001,
				"./player-portraits/nba-1642926.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						59,
						57,
						57,
						45,
						46,
						71,
						53
					],
					68,
					71,
					64,
					"nba-official-1642926-2026-09-23",
					0
				]
			],
			[
				"nba:1642927",
				"1642927",
				null,
				"Nate Bittle",
				[],
				"TOR",
				null,
				"C",
				null,
				"NBA2K",
				23,
				213.36,
				97.52235955,
				"./player-portraits/nba-1642927.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						68,
						61,
						41,
						40,
						57,
						65,
						55,
						52
					],
					68,
					71,
					75,
					"nba-official-1642927-2026-09-23",
					8
				]
			],
			[
				"nba:1642928",
				"1642928",
				null,
				"Dylan Cardwell",
				[],
				"SAC",
				"32",
				"C",
				"PF",
				"NBA2K",
				24,
				208.28,
				115.66605435000001,
				"./player-portraits/nba-1642928.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.1,
						"FG3A": .1,
						"GP": 44,
						"MIN": 20.6,
						"STL": .7,
						"BLK": 1.5
					},
					"advanced": { "USG_PCT": .108 }
				},
				[
					[
						52,
						71,
						52,
						62,
						83,
						87,
						72,
						60
					],
					75,
					77,
					82,
					"nba-official-1642928-2026-09-23",
					0
				]
			],
			[
				"nba:1642933",
				"1642933",
				null,
				"Keshon Gilbert",
				[],
				"ATL",
				null,
				"SG",
				"SF",
				"NBA2K",
				23,
				193.04,
				90.718474,
				"./player-portraits/nba-1642933.png",
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": .8,
						"GP": 4,
						"MIN": 18.4,
						"STL": .8,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .131 }
				},
				[
					[
						67,
						55,
						71,
						71,
						47,
						41,
						76,
						62
					],
					68,
					71,
					84,
					"nba-official-1642933-2026-09-23",
					2
				]
			],
			[
				"nba:1642935",
				"1642935",
				null,
				"Chucky Hepburn",
				[],
				"TOR",
				"24",
				"PG",
				null,
				"NBA2K",
				23,
				182.88,
				86.1825503,
				"./player-portraits/nba-1642935.png",
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 2.5,
						"GP": 2,
						"MIN": 6.6,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .219 }
				},
				[
					[
						64,
						49,
						76,
						78,
						45,
						41,
						75,
						61
					],
					68,
					71,
					78,
					"nba-official-1642935-2026-09-23",
					4
				]
			],
			[
				"nba:1642942",
				"1642942",
				null,
				"Jahmai Mashack",
				[],
				"MEM",
				null,
				"SG",
				"SF",
				"NBA2K",
				23,
				193.04,
				92.07925111,
				"./player-portraits/nba-1642942.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.3,
						"FG3A": 2.4,
						"GP": 31,
						"MIN": 21.7,
						"STL": 1.2,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .156 }
				},
				[
					[
						66,
						61,
						63,
						78,
						64,
						45,
						77,
						69
					],
					72,
					75,
					82,
					"nba-official-1642942-2026-09-23",
					2
				]
			],
			[
				"nba:1642948",
				"1642948",
				null,
				"Ryan Nembhard",
				[],
				"CHA",
				"9",
				"PG",
				null,
				"NBA2K",
				23,
				180.34,
				81.6466266,
				"./player-portraits/nba-1642948.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": 2.3,
						"GP": 60,
						"MIN": 19.5,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .173 }
				},
				[
					[
						74,
						52,
						86,
						57,
						38,
						43,
						73,
						63
					],
					72,
					75,
					87,
					"nba-official-1642948-2026-09-23",
					0
				]
			],
			[
				"nba:1642949",
				"1642949",
				null,
				"Yanic Konan Niederhäuser",
				[],
				"LAC",
				"14",
				"C",
				null,
				"NBA2K",
				23,
				210.82,
				109.76935354000001,
				"./player-portraits/nba-1642949.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": .1,
						"GP": 41,
						"MIN": 10.3,
						"STL": .1,
						"BLK": .7
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						60,
						73,
						37,
						46,
						72,
						75,
						77,
						55
					],
					73,
					76,
					72,
					"nba-official-1642949-2026-09-23",
					0
				]
			],
			[
				"nba:1642951",
				"1642951",
				null,
				"Sean Pedulla",
				[],
				"HOU",
				null,
				"PG",
				null,
				"NBA2K",
				23,
				185.42000000000002,
				88.45051215000001,
				"./player-portraits/nba-1642951.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.1,
						"FG3A": 1.4,
						"GP": 7,
						"MIN": 4.4,
						"STL": 0,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .219 }
				},
				[
					[
						71,
						54,
						76,
						56,
						43,
						43,
						72,
						58
					],
					68,
					71,
					83,
					"nba-official-1642951-2026-09-23",
					2
				]
			],
			[
				"nba:1642954",
				"1642954",
				null,
				"Will Richard",
				[],
				"GSW",
				"3",
				"SF",
				"SG",
				"NBA2K",
				23,
				190.5,
				93.44002822,
				"./player-portraits/nba-1642954.png",
				"2026-27",
				{
					"base": {
						"FGA": 5,
						"FG3A": 3.1,
						"GP": 69,
						"MIN": 20,
						"STL": 1.2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .123 }
				},
				[
					[
						77,
						64,
						61,
						66,
						56,
						47,
						76,
						67
					],
					75,
					78,
					83,
					"nba-official-1642954-2026-09-23",
					2
				]
			],
			[
				"nba:1642959",
				"1642959",
				null,
				"Chris Youngblood",
				[],
				"POR",
				"3",
				"SG",
				"SF",
				"NBA2K",
				24,
				193.04,
				null,
				"./player-portraits/nba-1642959.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.9,
						"FG3A": 1.6,
						"GP": 34,
						"MIN": 5.4,
						"STL": .1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .162 }
				},
				[
					[
						75,
						59,
						57,
						54,
						44,
						43,
						71,
						59
					],
					70,
					72,
					84,
					"nba-official-1642959-2026-09-23",
					6
				]
			],
			[
				"nba:1642962",
				"1642962",
				null,
				"Drake Powell",
				[],
				"BKN",
				"4",
				"SG",
				"SF",
				"NBA2K",
				21,
				195.58,
				88.45051215000001,
				"./player-portraits/nba-1642962.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": 2.9,
						"GP": 63,
						"MIN": 20.9,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .149 }
				},
				[
					[
						69,
						68,
						66,
						65,
						56,
						42,
						83,
						59
					],
					72,
					77,
					87,
					"nba-official-1642962-2026-09-23",
					0
				]
			],
			[
				"nba:1642964",
				"1642964",
				null,
				"Brooks Barnhizer",
				[],
				"OKC",
				"23",
				"SF",
				"PF",
				"NBA2K",
				24,
				195.58,
				104.32624510000001,
				"./player-portraits/nba-1642964.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": .6,
						"GP": 40,
						"MIN": 8.7,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .103 }
				},
				[
					[
						67,
						60,
						68,
						69,
						60,
						54,
						76,
						60
					],
					69,
					71,
					85,
					"nba-official-1642964-2026-09-23",
					0
				]
			],
			[
				"nba:1642967",
				"1642967",
				null,
				"John Poulakidas",
				[],
				"DAL",
				"1",
				"SG",
				"SF",
				"NBA2K",
				23,
				198.12,
				92.98643585,
				"./player-portraits/nba-1642967.png",
				"2026-27",
				{
					"base": {
						"FGA": 7,
						"FG3A": 5.9,
						"GP": 13,
						"MIN": 19.5,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						76,
						57,
						52,
						53,
						45,
						51,
						64,
						65
					],
					70,
					73,
					85,
					"nba-official-1642967-2026-09-23",
					2
				]
			],
			[
				"nba:1643007",
				"1643007",
				null,
				"Taelon Peter",
				[],
				"SAS",
				"4",
				"PG",
				"SG",
				"NBA2K",
				24,
				190.5,
				83.91458845000001,
				"./player-portraits/nba-1643007.png",
				"2026-27",
				{
					"base": {
						"FGA": 4.2,
						"FG3A": 3.3,
						"GP": 38,
						"MIN": 13,
						"STL": .7,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						75,
						61,
						67,
						58,
						45,
						47,
						74,
						62
					],
					70,
					72,
					84,
					"nba-official-1643007-2026-09-23",
					2
				]
			],
			[
				"nba:1643016",
				"1643016",
				null,
				"Bez Mbeng",
				[],
				"MIA",
				"21",
				"SG",
				"PG",
				"NBA2K",
				23,
				193.04,
				83.91458845000001,
				"./player-portraits/nba-1643016.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.7,
						"FG3A": 2.1,
						"GP": 15,
						"MIN": 32.8,
						"STL": 2.3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .106 }
				},
				[
					[
						64,
						58,
						66,
						72,
						58,
						45,
						74,
						64
					],
					70,
					73,
					85,
					"nba-official-1643016-2026-09-23",
					2
				]
			],
			[
				"nba:1643018",
				"1643018",
				null,
				"LJ Cryer",
				[],
				"GSW",
				"18",
				"PG",
				null,
				"NBA2K",
				24,
				182.88,
				null,
				"./player-portraits/nba-1643018.png",
				"2026-27",
				{
					"base": {
						"FGA": 6.5,
						"FG3A": 5.2,
						"GP": 18,
						"MIN": 16.2,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .196 }
				},
				[
					[
						78,
						50,
						78,
						50,
						34,
						34,
						72,
						63
					],
					72,
					74,
					77,
					"nba-official-1643018-2026-09-23",
					9
				]
			],
			[
				"nba:1643024",
				"1643024",
				null,
				"Chris Mañon",
				[],
				"LAL",
				"30",
				"SG",
				"SF",
				"NBA2K",
				24,
				193.04,
				94.80080533,
				"./player-portraits/nba-1643024.png",
				"2026-27",
				{
					"base": {
						"FGA": .7,
						"FG3A": .3,
						"GP": 9,
						"MIN": 5.1,
						"STL": .6,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .081 }
				},
				[
					[
						62,
						61,
						66,
						71,
						56,
						45,
						82,
						57
					],
					68,
					70,
					83,
					"nba-official-1643024-2026-09-23",
					0
				]
			],
			[
				"nba:1643047",
				"1643047",
				null,
				"CJ Huntley",
				[],
				"PHX",
				"22",
				"PF",
				"C",
				"NBA2K",
				24,
				210.82,
				104.32624510000001,
				"./player-portraits/nba-1643047.png",
				"2026-27",
				{
					"base": {
						"FGA": 2.8,
						"FG3A": .8,
						"GP": 4,
						"MIN": 10.1,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .107 }
				},
				[
					[
						65,
						72,
						48,
						49,
						58,
						70,
						67,
						51
					],
					68,
					70,
					83,
					"nba-official-1643047-2026-09-23",
					0
				]
			],
			[
				"nba:1643052",
				"1643052",
				null,
				"Chaney Johnson",
				[],
				"BKN",
				"31",
				"SG",
				"PF",
				"NBA2K",
				24,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1643052.png",
				"2026-27",
				{
					"base": {
						"FGA": 5.5,
						"FG3A": 1.8,
						"GP": 17,
						"MIN": 20.4,
						"STL": .9,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						69,
						71,
						62,
						63,
						65,
						54,
						79,
						58
					],
					72,
					74,
					85,
					"nba-official-1643052-2026-09-23",
					0
				]
			],
			[
				"nba:1643070",
				"1643070",
				null,
				"Jayden Nunn",
				[],
				"SAS",
				null,
				"SG",
				null,
				"INFERRED",
				23,
				193.04,
				86.1825503,
				"./player-portraits/nba-1643070.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						63,
						59,
						60,
						60,
						53,
						55,
						60,
						59
					],
					59,
					62,
					77,
					"nba-official-1643070-2026-09-23",
					5
				]
			],
			[
				"nba:1643093",
				"1643093",
				null,
				"Samson Johnson",
				[],
				"POR",
				null,
				"C",
				null,
				"INFERRED",
				24,
				208.28,
				101.60469088,
				"./player-portraits/nba-1643093.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						53,
						65,
						52,
						56,
						67,
						67,
						59,
						59
					],
					60,
					62,
					60,
					"nba-official-1643093-2026-09-23",
					5
				]
			],
			[
				"nba:1643148",
				"1643148",
				null,
				"Saint Thomas",
				[],
				"PHI",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				200.66,
				106.59420695,
				"./player-portraits/nba-1643148.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						64,
						64,
						62,
						64,
						62,
						63,
						63,
						63
					],
					63,
					66,
					65,
					"nba-official-1643148-2026-09-23",
					5
				]
			],
			[
				"nba:1643257",
				"1643257",
				null,
				"Jayson Kent",
				[],
				"POR",
				null,
				"SF",
				"PF",
				"NBA2K",
				24,
				203.2,
				97.52235955,
				"./player-portraits/nba-1643257.png",
				"2026-27",
				{
					"base": {
						"FGA": 1.4,
						"FG3A": .8,
						"GP": 5,
						"MIN": 4.5,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .137 }
				},
				[
					[
						69,
						62,
						58,
						48,
						41,
						35,
						72,
						49
					],
					68,
					70,
					83,
					"nba-official-1643257-2026-09-23",
					0
				]
			],
			[
				"nba:1643394",
				"1643394",
				null,
				"Keylan Boone",
				[],
				"POR",
				null,
				"SF",
				null,
				"INFERRED",
				25,
				203.2,
				90.718474,
				"./player-portraits/nba-1643394.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						65,
						63,
						65,
						63,
						64,
						64,
						64
					],
					64,
					65,
					72,
					"nba-official-1643394-2026-09-23",
					5
				]
			],
			[
				"nba:1643407",
				"1643407",
				null,
				"AJ Dybantsa",
				[],
				"WAS",
				"4",
				"SF",
				"PF",
				"NBA2K",
				19,
				205.74,
				95.2543977,
				"./player-portraits/nba-1643407.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						75,
						77,
						68,
						62,
						58,
						58,
						83,
						63
					],
					80,
					87,
					83,
					"nba-official-1643407-2026-09-23",
					0
				]
			],
			[
				"nba:1643408",
				"1643408",
				null,
				"Darryn Peterson",
				[],
				"UTA",
				"22",
				"SG",
				"PG",
				"NBA2K",
				19,
				198.12,
				92.98643585,
				"./player-portraits/nba-1643408.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						81,
						73,
						76,
						67,
						59,
						49,
						82,
						70
					],
					81,
					88,
					80,
					"nba-official-1643408-2026-09-23",
					0
				]
			],
			[
				"nba:1643409",
				"1643409",
				null,
				"Cameron Boozer",
				[],
				"MEM",
				"27",
				"PF",
				"C",
				"NBA2K",
				19,
				208.28,
				113.3980925,
				"./player-portraits/nba-1643409.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						81,
						76,
						73,
						57,
						69,
						77,
						76,
						74
					],
					84,
					91,
					80,
					"nba-official-1643409-2026-09-23",
					0
				]
			],
			[
				"nba:1643410",
				"1643410",
				null,
				"Caleb Wilson",
				[],
				"CHI",
				"8",
				"PF",
				"SF",
				"NBA2K",
				20,
				208.28,
				97.52235955,
				"./player-portraits/nba-1643410.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						79,
						79,
						62,
						74,
						72,
						61,
						82,
						74
					],
					82,
					88,
					67,
					"nba-official-1643410-2026-09-23",
					0
				]
			],
			[
				"nba:1643411",
				"1643411",
				null,
				"Darius Acuff Jr.",
				[],
				"SAC",
				"5",
				"PG",
				"SG",
				"MANUAL_OVERRIDE",
				19,
				187.96,
				86.1825503,
				"./player-portraits/nba-1643411.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						84,
						64,
						87,
						54,
						40,
						43,
						82,
						69
					],
					84,
					91,
					80,
					"nba-official-1643411-2026-09-23",
					10
				]
			],
			[
				"nba:1643412",
				"1643412",
				null,
				"Kingston Flemings",
				[],
				"ATL",
				"4",
				"PG",
				"SG",
				"NBA2K",
				19,
				193.04,
				86.1825503,
				"./player-portraits/nba-1643412.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						76,
						61,
						82,
						64,
						54,
						46,
						82,
						67
					],
					76,
					83,
					80,
					"nba-official-1643412-2026-09-23",
					0
				]
			],
			[
				"nba:1643413",
				"1643413",
				null,
				"Keaton Wagler",
				[],
				"LAC",
				"1",
				"PG",
				"SG",
				"NBA2K",
				19,
				198.12,
				79.37866475,
				"./player-portraits/nba-1643413.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						79,
						57,
						78,
						60,
						49,
						53,
						74,
						69
					],
					78,
					85,
					80,
					"nba-official-1643413-2026-09-23",
					0
				]
			],
			[
				"nba:1643414",
				"1643414",
				null,
				"Mikel Brown Jr.",
				[],
				"BKN",
				"0",
				"PG",
				"SG",
				"NBA2K",
				20,
				195.58,
				86.1825503,
				"./player-portraits/nba-1643414.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						79,
						67,
						80,
						57,
						47,
						41,
						77,
						66
					],
					77,
					83,
					80,
					"nba-official-1643414-2026-09-23",
					0
				]
			],
			[
				"nba:1643415",
				"1643415",
				null,
				"Brayden Burries",
				[],
				"MIL",
				"0",
				"PG",
				"SG",
				"NBA2K",
				21,
				193.04,
				92.98643585,
				"./player-portraits/nba-1643415.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						78,
						68,
						76,
						59,
						51,
						66,
						78,
						67
					],
					77,
					82,
					80,
					"nba-official-1643415-2026-09-23",
					0
				]
			],
			[
				"nba:1643416",
				"1643416",
				null,
				"Chris Cenac Jr.",
				[],
				"BOS",
				"12",
				"PF",
				"C",
				"NBA2K",
				19,
				210.82,
				108.8621688,
				"./player-portraits/nba-1643416.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						60,
						68,
						51,
						55,
						66,
						73,
						76,
						52
					],
					71,
					78,
					80,
					"nba-official-1643416-2026-09-23",
					0
				]
			],
			[
				"nba:1643417",
				"1643417",
				null,
				"Nate Ament",
				[],
				"MIL",
				null,
				"SF",
				"PF",
				"NBA2K",
				19,
				208.28,
				93.89362059,
				"./player-portraits/nba-1643417.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						65,
						65,
						55,
						52,
						50,
						69,
						61
					],
					75,
					82,
					80,
					"nba-official-1643417-2026-09-23",
					0
				]
			],
			[
				"nba:1643418",
				"1643418",
				null,
				"Cameron Carr",
				[],
				"LAL",
				"43",
				"SG",
				"SF",
				"NBA2K",
				21,
				195.58,
				79.37866475,
				"./player-portraits/nba-1643418.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						72,
						61,
						68,
						57,
						50,
						45,
						81,
						58
					],
					72,
					77,
					83,
					"nba-official-1643418-2026-09-23",
					0
				]
			],
			[
				"nba:1643419",
				"1643419",
				null,
				"Hannes Steinbach",
				[],
				"CHA",
				"22",
				"C",
				"PF",
				"NBA2K",
				20,
				210.82,
				null,
				"./player-portraits/nba-1643419.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						70,
						51,
						50,
						65,
						79,
						68,
						55
					],
					71,
					77,
					80,
					"nba-official-1643419-2026-09-23",
					6
				]
			],
			[
				"nba:1643509",
				"1643509",
				null,
				"Meleek Thomas",
				[],
				"CLE",
				"15",
				"SF",
				"SG",
				"NBA2K",
				20,
				195.58,
				83.91458845000001,
				"./player-portraits/nba-1643509.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						81,
						57,
						67,
						62,
						46,
						46,
						75,
						65
					],
					78,
					84,
					80,
					"nba-official-1643509-2026-09-23",
					0
				]
			],
			[
				"nba:1643510",
				"1643510",
				null,
				"Karim Lopez",
				[],
				"MEM",
				"35",
				"SF",
				"PF",
				"NBA2K",
				19,
				203.2,
				95.2543977,
				"./player-portraits/nba-1643510.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						70,
						67,
						57,
						61,
						58,
						76,
						58
					],
					72,
					79,
					83,
					"nba-official-1643510-2026-09-23",
					0
				]
			],
			[
				"nba:1643512",
				"1643512",
				null,
				"Allen Graves",
				[],
				"TOR",
				"22",
				"PF",
				"C",
				"NBA2K",
				20,
				205.74,
				102.05828325,
				"./player-portraits/nba-1643512.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						70,
						62,
						51,
						55,
						59,
						73,
						57
					],
					73,
					79,
					80,
					"nba-official-1643512-2026-09-23",
					0
				]
			],
			[
				"nba:1643515",
				"1643515",
				null,
				"Christian Anderson",
				[],
				"CHA",
				"5",
				"PG",
				null,
				"NBA2K",
				20,
				182.88,
				74.84274105,
				"./player-portraits/nba-1643515.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						53,
						83,
						60,
						49,
						47,
						78,
						62
					],
					72,
					78,
					79,
					"nba-official-1643515-2026-09-23",
					0
				]
			],
			[
				"nba:1643516",
				"1643516",
				null,
				"Morez Johnson Jr.",
				[],
				"DAL",
				"14",
				"C",
				"PF",
				"NBA2K",
				20,
				205.74,
				113.3980925,
				"./player-portraits/nba-1643516.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						69,
						73,
						52,
						58,
						62,
						73,
						83,
						59
					],
					76,
					82,
					77,
					"nba-official-1643516-2026-09-23",
					0
				]
			],
			[
				"nba:1643517",
				"1643517",
				null,
				"Dailyn Swain",
				[],
				"CHI",
				"5",
				"SF",
				"PG",
				"NBA2K",
				21,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1643517.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						64,
						65,
						67,
						68,
						54,
						55,
						78,
						57
					],
					71,
					76,
					80,
					"nba-official-1643517-2026-09-23",
					0
				]
			],
			[
				"nba:1643519",
				"1643519",
				null,
				"Jayden Quaintance",
				[],
				"SAS",
				"22",
				"C",
				"PF",
				"NBA2K",
				19,
				208.28,
				115.66605435000001,
				"./player-portraits/nba-1643519.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						44,
						66,
						57,
						65,
						72,
						68,
						79,
						55
					],
					70,
					77,
					80,
					"nba-official-1643519-2026-09-23",
					0
				]
			],
			[
				"nba:1643520",
				"1643520",
				null,
				"Koa Peat",
				[],
				"PHX",
				"18",
				"PF",
				"SF",
				"NBA2K",
				19,
				203.2,
				106.59420695,
				"./player-portraits/nba-1643520.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						60,
						78,
						63,
						55,
						60,
						49,
						84,
						57
					],
					71,
					78,
					80,
					"nba-official-1643520-2026-09-23",
					0
				]
			],
			[
				"nba:1643530",
				"1643530",
				null,
				"Aday Mara",
				[],
				"OKC",
				"15",
				"C",
				null,
				"NBA2K",
				21,
				218.44,
				115.66605435000001,
				"./player-portraits/nba-1643530.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						68,
						71,
						53,
						48,
						80,
						77,
						63,
						71
					],
					78,
					83,
					80,
					"nba-official-1643530-2026-09-23",
					0
				]
			],
			[
				"nba:1643536",
				"1643536",
				null,
				"Ebuka Okorie",
				[],
				"DET",
				null,
				"PG",
				"SG",
				"NBA2K",
				19,
				187.96,
				83.91458845000001,
				"./player-portraits/nba-1643536.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						72,
						52,
						79,
						61,
						39,
						44,
						79,
						58
					],
					71,
					78,
					80,
					"nba-official-1643536-2026-09-23",
					0
				]
			],
			[
				"nba:1643538",
				"1643538",
				null,
				"Joshua Jefferson",
				[],
				"BKN",
				"9",
				"PF",
				"SF",
				"NBA2K",
				22,
				205.74,
				108.8621688,
				"./player-portraits/nba-1643538.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						68,
						66,
						65,
						60,
						57,
						71,
						59
					],
					70,
					74,
					80,
					"nba-official-1643538-2026-09-23",
					0
				]
			],
			[
				"nba:1643539",
				"1643539",
				null,
				"Henri Veesaar",
				[],
				"ATL",
				"13",
				"C",
				"PF",
				"NBA2K",
				22,
				213.36,
				102.05828325,
				"./player-portraits/nba-1643539.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						71,
						57,
						44,
						63,
						75,
						74,
						52
					],
					70,
					74,
					82,
					"nba-official-1643539-2026-09-23",
					0
				]
			],
			[
				"nba:1643542",
				"1643542",
				null,
				"Tarris Reed Jr.",
				[],
				"SAS",
				"10",
				"C",
				null,
				"NBA2K",
				23,
				210.82,
				120.20197805000001,
				"./player-portraits/nba-1643542.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						49,
						69,
						57,
						58,
						71,
						80,
						75,
						54
					],
					71,
					74,
					80,
					"nba-official-1643542-2026-09-23",
					0
				]
			],
			[
				"nba:1643544",
				"1643544",
				null,
				"Zuby Ejiofor",
				[],
				"ATL",
				"20",
				"C",
				"PF",
				"NBA2K",
				22,
				205.74,
				108.8621688,
				"./player-portraits/nba-1643544.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						68,
						64,
						64,
						68,
						71,
						78,
						61
					],
					73,
					77,
					84,
					"nba-official-1643544-2026-09-23",
					0
				]
			],
			[
				"nba:1643547",
				"1643547",
				null,
				"Sergio de Larrea",
				[],
				"DAL",
				"55",
				"PG",
				"SG",
				"NBA2K",
				20,
				195.58,
				79.37866475,
				"./player-portraits/nba-1643547.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						64,
						71,
						53,
						48,
						51,
						73,
						61
					],
					70,
					76,
					80,
					"nba-official-1643547-2026-09-23",
					0
				]
			],
			[
				"nba:1643548",
				"1643548",
				null,
				"Tyler Bilodeau",
				[],
				"BKN",
				"34",
				"PF",
				null,
				"NBA2K",
				22,
				205.74,
				104.32624510000001,
				"./player-portraits/nba-1643548.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						67,
						60,
						51,
						49,
						49,
						69,
						55
					],
					69,
					73,
					84,
					"nba-official-1643548-2026-09-23",
					0
				]
			],
			[
				"nba:1643551",
				"1643551",
				null,
				"Ja'Kobi Gillespie",
				[],
				"SAS",
				null,
				"PG",
				"SG",
				"NBA2K",
				22,
				185.42000000000002,
				84.36818082,
				"./player-portraits/nba-1643551.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						70,
						50,
						75,
						67,
						44,
						36,
						78,
						59
					],
					69,
					73,
					80,
					"nba-official-1643551-2026-09-23",
					0
				]
			],
			[
				"nba:1643552",
				"1643552",
				null,
				"Braden Smith",
				[],
				"IND",
				"3",
				"PG",
				null,
				"NBA2K",
				23,
				182.88,
				77.1107029,
				"./player-portraits/nba-1643552.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						76,
						50,
						82,
						60,
						50,
						33,
						71,
						63
					],
					72,
					75,
					83,
					"nba-official-1643552-2026-09-23",
					0
				]
			],
			[
				"nba:1643553",
				"1643553",
				null,
				"Ryan Conwell",
				[],
				"MIA",
				"4",
				"PG",
				"SG",
				"NBA2K",
				22,
				193.04,
				97.52235955,
				"./player-portraits/nba-1643553.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						75,
						55,
						65,
						67,
						48,
						45,
						75,
						67
					],
					72,
					76,
					85,
					"nba-official-1643553-2026-09-23",
					0
				]
			],
			[
				"nba:1643555",
				"1643555",
				null,
				"Jaron Pierre Jr.",
				[],
				"NOP",
				"10",
				"SG",
				null,
				"MANUAL_OVERRIDE",
				24,
				195.58,
				95.2543977,
				"./player-portraits/nba-1643555.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						70,
						59,
						61,
						52,
						47,
						35,
						73,
						52
					],
					68,
					70,
					83,
					"nba-official-1643555-2026-09-23",
					0
				]
			],
			[
				"nba:1643558",
				"1643558",
				null,
				"Jaden Bradley",
				[],
				"TOR",
				null,
				"PG",
				"SG",
				"NBA2K",
				23,
				190.5,
				90.718474,
				"./player-portraits/nba-1643558.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						47,
						74,
						65,
						43,
						37,
						80,
						61
					],
					69,
					72,
					80,
					"nba-official-1643558-2026-09-23",
					0
				]
			],
			[
				"nba:1643564",
				"1643564",
				null,
				"KeShawn Murphy",
				[],
				"WAS",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				208.28,
				104.32624510000001,
				"./player-portraits/nba-1643564.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						62,
						62,
						60,
						62,
						60,
						61,
						61,
						61
					],
					61,
					64,
					59,
					"nba-official-1643564-2026-09-23",
					5
				]
			],
			[
				"nba:1643567",
				"1643567",
				null,
				"Emanuel Sharp",
				[],
				"SAC",
				"34",
				"SG",
				"PG",
				"NBA2K",
				22,
				190.5,
				95.2543977,
				"./player-portraits/nba-1643567.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						75,
						54,
						62,
						58,
						49,
						38,
						74,
						60
					],
					70,
					74,
					81,
					"nba-official-1643567-2026-09-23",
					0
				]
			],
			[
				"nba:1643568",
				"1643568",
				null,
				"Nick Martinelli",
				[],
				"LAC",
				null,
				"PF",
				"SF",
				"NBA2K",
				22,
				200.66,
				99.79032140000001,
				"./player-portraits/nba-1643568.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						64,
						54,
						45,
						48,
						53,
						60,
						52
					],
					68,
					72,
					80,
					"nba-official-1643568-2026-09-23",
					2
				]
			],
			[
				"nba:1643570",
				"1643570",
				null,
				"Bruce Thornton",
				[],
				"HOU",
				null,
				"PG",
				"SG",
				"NBA2K",
				23,
				187.96,
				97.52235955,
				"./player-portraits/nba-1643570.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						74,
						53,
						77,
						56,
						42,
						39,
						74,
						56
					],
					70,
					73,
					82,
					"nba-official-1643570-2026-09-23",
					0
				]
			],
			[
				"nba:1643572",
				"1643572",
				null,
				"Rafael Castro",
				[],
				"HOU",
				null,
				"PF",
				"C",
				"NBA2K",
				23,
				210.82,
				99.79032140000001,
				"./player-portraits/nba-1643572.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						53,
						66,
						54,
						50,
						62,
						71,
						72,
						49
					],
					68,
					71,
					78,
					"nba-official-1643572-2026-09-23",
					2
				]
			],
			[
				"nba:1643573",
				"1643573",
				null,
				"Kylan Boswell",
				[],
				"CHA",
				null,
				"PG",
				"SG",
				"NBA2K",
				21,
				187.96,
				90.718474,
				"./player-portraits/nba-1643573.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						68,
						50,
						73,
						67,
						50,
						42,
						77,
						61
					],
					68,
					73,
					81,
					"nba-official-1643573-2026-09-23",
					2
				]
			],
			[
				"nba:1643575",
				"1643575",
				null,
				"Duke Miles",
				[],
				"PHI",
				null,
				"SG",
				null,
				"INFERRED",
				24,
				187.96,
				79.37866475,
				"./player-portraits/nba-1643575.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						61,
						62,
						62,
						55,
						57,
						62,
						61
					],
					61,
					63,
					67,
					"nba-official-1643575-2026-09-23",
					5
				]
			],
			[
				"nba:1643576",
				"1643576",
				null,
				"Maliq Brown",
				[],
				"SAS",
				null,
				"PF",
				"C",
				"NBA2K",
				22,
				205.74,
				102.05828325,
				"./player-portraits/nba-1643576.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						51,
						62,
						55,
						74,
						71,
						54,
						80,
						57
					],
					69,
					73,
					80,
					"nba-official-1643576-2026-09-23",
					0
				]
			],
			[
				"nba:1643588",
				"1643588",
				null,
				"Tobi Lawal",
				[],
				"DAL",
				"33",
				"PF",
				"SF",
				"NBA2K",
				23,
				203.2,
				97.52235955,
				"./player-portraits/nba-1643588.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						55,
						69,
						60,
						54,
						59,
						64,
						81,
						48
					],
					69,
					72,
					80,
					"nba-official-1643588-2026-09-23",
					0
				]
			],
			[
				"nba:1643590",
				"1643590",
				null,
				"Felix Okpara",
				[],
				"WAS",
				null,
				"C",
				null,
				"NBA2K",
				22,
				210.82,
				106.59420695,
				"./player-portraits/nba-1643590.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						52,
						67,
						49,
						56,
						69,
						63,
						79,
						48
					],
					69,
					73,
					80,
					"nba-official-1643590-2026-09-23",
					0
				]
			],
			[
				"nba:1643591",
				"1643591",
				null,
				"Tobe Awaka",
				[],
				"CHI",
				null,
				"C",
				"PF",
				"NBA2K",
				22,
				203.2,
				113.3980925,
				"./player-portraits/nba-1643591.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						56,
						63,
						48,
						50,
						58,
						71,
						78,
						49
					],
					68,
					72,
					90,
					"nba-official-1643591-2026-09-23",
					0
				]
			],
			[
				"nba:1643592",
				"1643592",
				null,
				"Nick Boyd",
				[],
				"GSW",
				null,
				"SG",
				null,
				"INFERRED",
				25,
				190.5,
				80.28584949,
				"./player-portraits/nba-1643592.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						68,
						64,
						65,
						65,
						58,
						60,
						65,
						64
					],
					64,
					65,
					80,
					"nba-official-1643592-2026-09-23",
					5
				]
			],
			[
				"nba:1643593",
				"1643593",
				null,
				"Izaiyah Nelson",
				[],
				"ORL",
				"25",
				"C",
				null,
				"NBA2K",
				22,
				208.28,
				98.88313666,
				"./player-portraits/nba-1643593.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						52,
						66,
						55,
						62,
						70,
						75,
						78,
						50
					],
					69,
					73,
					80,
					"nba-official-1643593-2026-09-23",
					0
				]
			],
			[
				"nba:1643595",
				"1643595",
				null,
				"Quadir Copeland",
				[],
				"HOU",
				null,
				"SG",
				"SF",
				"NBA2K",
				23,
				198.12,
				92.07925111,
				"./player-portraits/nba-1643595.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						66,
						59,
						69,
						67,
						51,
						43,
						73,
						59
					],
					68,
					71,
					80,
					"nba-official-1643595-2026-09-23",
					0
				]
			],
			[
				"nba:1643614",
				"1643614",
				null,
				"Peter Suder",
				[],
				"CHI",
				"35",
				"SG",
				null,
				"INFERRED",
				23,
				195.58,
				97.52235955,
				"./player-portraits/nba-1643614.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						63,
						59,
						60,
						60,
						53,
						55,
						60,
						59
					],
					59,
					62,
					77,
					"nba-official-1643614-2026-09-23",
					5
				]
			],
			[
				"nba:1643620",
				"1643620",
				null,
				"Tucker DeVries",
				[],
				"BOS",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643620.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						63,
						63,
						61,
						63,
						61,
						62,
						62,
						62
					],
					62,
					65,
					58,
					"nba-official-1643620-2026-09-23",
					11
				]
			],
			[
				"nba:1643621",
				"1643621",
				null,
				"Tre Donaldson",
				[],
				"MIA",
				"24",
				"PG",
				null,
				"NBA2K",
				22,
				190.5,
				88.45051215000001,
				"./player-portraits/nba-1643621.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						69,
						53,
						75,
						67,
						49,
						45,
						78,
						61
					],
					68,
					72,
					83,
					"nba-official-1643621-2026-09-23",
					2
				]
			],
			[
				"nba:1643624",
				"1643624",
				null,
				"Bryce Hopkins",
				[],
				"DEN",
				null,
				"SF",
				"PF",
				"NBA2K",
				25,
				null,
				null,
				"./player-portraits/nba-1643624.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						67,
						62,
						63,
						58,
						59,
						76,
						57
					],
					70,
					71,
					83,
					"nba-official-1643624-2026-09-23",
					12
				]
			],
			[
				"nba:1643627",
				"1643627",
				null,
				"Keba Keita",
				[],
				"IND",
				null,
				"C",
				null,
				"INFERRED",
				23,
				203.2,
				106.59420695,
				"./player-portraits/nba-1643627.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						54,
						66,
						53,
						57,
						68,
						68,
						60,
						60
					],
					61,
					64,
					67,
					"nba-official-1643627-2026-09-23",
					5
				]
			],
			[
				"nba:1643633",
				"1643633",
				null,
				"Graham Ike",
				[],
				"GSW",
				null,
				"C",
				"PF",
				"NBA2K",
				24,
				null,
				null,
				"./player-portraits/nba-1643633.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						71,
						69,
						57,
						57,
						59,
						75,
						68,
						56
					],
					71,
					73,
					80,
					"nba-official-1643633-2026-09-23",
					13
				]
			],
			[
				"nba:1643634",
				"1643634",
				null,
				"Boopie Miller",
				[],
				"DEN",
				null,
				"SG",
				null,
				"INFERRED",
				23,
				185.42000000000002,
				78.47148001000001,
				"./player-portraits/nba-1643634.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						69,
						65,
						66,
						66,
						59,
						61,
						66,
						65
					],
					65,
					68,
					63,
					"nba-official-1643634-2026-09-23",
					5
				]
			],
			[
				"nba:1643637",
				"1643637",
				null,
				"Jaylin Sellers",
				[],
				"CHI",
				null,
				"PG",
				"SG",
				"NBA2K",
				23,
				null,
				null,
				"./player-portraits/nba-1643637.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						73,
						57,
						62,
						66,
						48,
						62,
						75,
						58
					],
					69,
					72,
					81,
					"nba-official-1643637-2026-09-23",
					14
				]
			],
			[
				"nba:1643640",
				"1643640",
				null,
				"Ernest Udeh, Jr.",
				[],
				"CLE",
				"39",
				"C",
				null,
				"NBA2K",
				22,
				210.82,
				120.65557042,
				"./player-portraits/nba-1643640.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						39,
						64,
						33,
						54,
						72,
						72,
						75,
						50
					],
					68,
					72,
					83,
					"nba-official-1643640-2026-09-23",
					0
				]
			],
			[
				"nba:1643655",
				"1643655",
				null,
				"John Camden",
				[],
				"PHX",
				null,
				"SF",
				null,
				"INFERRED",
				24,
				203.2,
				94.34721296000001,
				"./player-portraits/nba-1643655.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						65,
						63,
						65,
						63,
						64,
						64,
						64
					],
					64,
					66,
					64,
					"nba-official-1643655-2026-09-23",
					5
				]
			],
			[
				"nba:1643709",
				"1643709",
				null,
				"Miles Barnstable",
				[],
				"SAS",
				null,
				"SG",
				null,
				"INFERRED",
				22,
				187.96,
				81.6466266,
				"./player-portraits/nba-1643709.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						70,
						66,
						67,
						67,
						60,
						62,
						67,
						66
					],
					66,
					70,
					70,
					"nba-official-1643709-2026-09-23",
					5
				]
			],
			[
				"nba:1643710",
				"1643710",
				null,
				"Corey Camper",
				[],
				"PHX",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643710.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						65,
						63,
						65,
						63,
						64,
						64,
						64
					],
					64,
					67,
					72,
					"nba-official-1643710-2026-09-23",
					11
				]
			],
			[
				"nba:1643717",
				"1643717",
				null,
				"Josh Dix",
				[],
				"OKC",
				null,
				"SG",
				"SF",
				"NBA2K",
				22,
				null,
				null,
				"./player-portraits/nba-1643717.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						69,
						62,
						61,
						53,
						46,
						41,
						68,
						55
					],
					68,
					72,
					77,
					"nba-official-1643717-2026-09-23",
					14
				]
			],
			[
				"nba:1643724",
				"1643724",
				null,
				"Isaac McKneely",
				[],
				"ATL",
				null,
				"SF",
				null,
				"INFERRED",
				22,
				null,
				null,
				"./player-portraits/nba-1643724.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						60,
						60,
						58,
						60,
						58,
						59,
						59,
						59
					],
					59,
					63,
					77,
					"nba-official-1643724-2026-09-23",
					11
				]
			],
			[
				"nba:1643727",
				"1643727",
				null,
				"J'Vonne Hadley",
				[],
				"MIA",
				null,
				"SF",
				null,
				"INFERRED",
				24,
				null,
				null,
				"./player-portraits/nba-1643727.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						63,
						63,
						61,
						63,
						61,
						62,
						62,
						62
					],
					62,
					64,
					74,
					"nba-official-1643727-2026-09-23",
					11
				]
			],
			[
				"nba:1643732",
				"1643732",
				null,
				"Chase Ross",
				[],
				"LAL",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643732.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						65,
						63,
						65,
						63,
						64,
						64,
						64
					],
					64,
					67,
					64,
					"nba-official-1643732-2026-09-23",
					11
				]
			],
			[
				"nba:1643738",
				"1643738",
				null,
				"Malik Dia",
				[],
				"NOP",
				"8",
				"PF",
				"C",
				"NBA2K",
				22,
				205.74,
				113.3980925,
				"./player-portraits/nba-1643738.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						64,
						69,
						54,
						47,
						56,
						60,
						70,
						50
					],
					68,
					72,
					77,
					"nba-official-1643738-2026-09-23",
					2
				]
			],
			[
				"nba:1643740",
				"1643740",
				null,
				"Jordan Riley",
				[],
				"DET",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643740.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						62,
						62,
						60,
						62,
						60,
						61,
						61,
						61
					],
					61,
					64,
					75,
					"nba-official-1643740-2026-09-23",
					11
				]
			],
			[
				"nba:1643744",
				"1643744",
				null,
				"Houston Mallette",
				[],
				"CHI",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643744.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						66,
						66,
						64,
						66,
						64,
						65,
						65,
						65
					],
					65,
					68,
					63,
					"nba-official-1643744-2026-09-23",
					11
				]
			],
			[
				"nba:1643754",
				"1643754",
				null,
				"Cristoph Tilly",
				[],
				"OKC",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643754.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						65,
						65,
						63,
						65,
						63,
						64,
						64,
						64
					],
					64,
					67,
					80,
					"nba-official-1643754-2026-09-23",
					11
				]
			],
			[
				"nba:1643758",
				"1643758",
				null,
				"AK Okereke",
				[],
				"LAL",
				"31",
				"PF",
				null,
				"NBA2K",
				23,
				200.66,
				110.67653828,
				"./player-portraits/nba-1643758.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						66,
						64,
						58,
						54,
						57,
						51,
						71,
						53
					],
					68,
					71,
					80,
					"nba-official-1643758-2026-09-23",
					2
				]
			],
			[
				"nba:1643761",
				"1643761",
				null,
				"Nick Pringle",
				[],
				"BKN",
				null,
				"SF",
				null,
				"INFERRED",
				25,
				208.28,
				103.41906036,
				"./player-portraits/nba-1643761.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						61,
						61,
						59,
						61,
						59,
						60,
						60,
						60
					],
					60,
					61,
					76,
					"nba-official-1643761-2026-09-23",
					5
				]
			],
			[
				"nba:1643778",
				"1643778",
				null,
				"Samuel Hoiberg",
				[],
				"PHX",
				null,
				"SF",
				null,
				"INFERRED",
				23,
				null,
				null,
				"./player-portraits/nba-1643778.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						67,
						67,
						65,
						67,
						65,
						66,
						66,
						66
					],
					66,
					69,
					78,
					"nba-official-1643778-2026-09-23",
					11
				]
			],
			[
				"nba:1643792",
				"1643792",
				null,
				"Rienk Mast",
				[],
				"IND",
				null,
				"C",
				null,
				"INFERRED",
				25,
				208.28,
				112.49090776,
				"./player-portraits/nba-1643792.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						59,
						71,
						58,
						62,
						73,
						73,
						65,
						65
					],
					66,
					67,
					70,
					"nba-official-1643792-2026-09-23",
					5
				]
			],
			[
				"nba:1643813",
				"1643813",
				null,
				"Alpha Diallo",
				[],
				"DEN",
				null,
				"SG",
				"SF",
				"NBA2K",
				29,
				null,
				null,
				"./player-portraits/nba-1643813.png",
				"2026-27",
				{
					"base": {},
					"advanced": {}
				},
				[
					[
						66,
						62,
						66,
						76,
						63,
						42,
						75,
						64
					],
					71,
					71,
					72,
					"nba-official-1643813-2026-09-23",
					12
				]
			]
		];
		const players = rows.map((row) => Object.fromEntries(keys.map((key, i) => [key, key === "projection" ? Object.fromEntries(projectionKeys.map((field, j) => [field, field === "attributes" ? Object.fromEntries(attributeKeys.map((attribute, k) => [attribute, row[i][j][k]])) : field === "qualityFlags" ? qualityFlags[row[i][j]].slice() : row[i][j]])) : row[i]])));
		return {
			...{
				"schemaVersion": 2,
				"datasetVersion": "nba-official-2026-27-2026-09-23+nba2k27-api-2026-11-28+potential-age1.v1",
				"generatedAt": "2026-09-23T00:00:00.000Z",
				"ratingModelVersion": "nba2k27-api-full-profile-map-v1",
				"source": {
					"nbaApiVersion": "1.11.4",
					"currentSeason": "2026-27",
					"historicalSeasons": [
						"2005-06",
						"2006-07",
						"2007-08",
						"2008-09",
						"2009-10",
						"2010-11",
						"2011-12",
						"2012-13",
						"2013-14",
						"2014-15",
						"2015-16",
						"2016-17",
						"2017-18",
						"2018-19",
						"2019-20",
						"2020-21",
						"2021-22",
						"2022-23",
						"2023-24",
						"2024-25"
					],
					"endpoints": [
						"LeagueDashPlayerStats/Base",
						"LeagueDashPlayerStats/Advanced",
						"LeagueDashPlayerBioStats",
						"LeagueHustleStatsPlayer",
						"LeagueDashPtStats/Drives",
						"LeagueDashPtStats/CatchShoot",
						"LeagueDashPtDefend/Overall",
						"CommonTeamRoster"
					],
					"hupuMappingVersion": "unmapped",
					"nba2k": {
						"snapshotVersion": "nba2kapi-2k27-2026-11-28",
						"provider": "NBA2K API",
						"official": false,
						"mappingVersion": "nba2k27-eight-attribute-map.v1",
						"syncedAt": "2026-12-04T01:46:35.033Z"
					}
				},
				"historicalTemplates": [
					{
						"sourcePlayerId": "nba:101106",
						"sourceName": "Andrew Bogut",
						"sourceSeason": "2005-06",
						"peakSeason": "2015-16",
						"era": "2005s",
						"position": "C",
						"heightCm": 213,
						"weightKg": 111,
						"rookieAttributes": {
							"shooting": 60,
							"finishing": 80,
							"playmaking": 77,
							"perimeterDefense": 64,
							"interiorDefense": 79,
							"rebounding": 85,
							"athleticism": 67,
							"basketballIq": 75
						},
						"peakOverall": 78,
						"durability": 76,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0804,
							"rimRate": .58,
							"usageTendency": 57
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:101236",
						"sourceName": "Chuck Hayes",
						"sourceSeason": "2005-06",
						"peakSeason": "2010-11",
						"era": "2005s",
						"position": "SG",
						"heightCm": 198,
						"weightKg": 110,
						"rookieAttributes": {
							"shooting": 62,
							"finishing": 86,
							"playmaking": 55,
							"perimeterDefense": 78,
							"interiorDefense": 81,
							"rebounding": 92,
							"athleticism": 71,
							"basketballIq": 84
						},
						"peakOverall": 77,
						"durability": 81,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .58,
							"usageTendency": 48
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1112",
						"sourceName": "Ben Wallace",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "SF",
						"heightCm": 206,
						"weightKg": 109,
						"rookieAttributes": {
							"shooting": 54,
							"finishing": 80,
							"playmaking": 70,
							"perimeterDefense": 78,
							"interiorDefense": 86,
							"rebounding": 92,
							"athleticism": 78,
							"basketballIq": 87
						},
						"peakOverall": 78,
						"durability": 87,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .054,
							"rimRate": .58,
							"usageTendency": 54
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1495",
						"sourceName": "Tim Duncan",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "C",
						"heightCm": 211,
						"weightKg": 118,
						"rookieAttributes": {
							"shooting": 76,
							"finishing": 76,
							"playmaking": 77,
							"perimeterDefense": 67,
							"interiorDefense": 86,
							"rebounding": 91,
							"athleticism": 74,
							"basketballIq": 84
						},
						"peakOverall": 79,
						"durability": 91,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .092,
							"rimRate": .5766,
							"usageTendency": 72
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1626161",
						"sourceName": "Willie Cauley-Stein",
						"sourceSeason": "2015-16",
						"peakSeason": "2018-19",
						"era": "2015s",
						"position": "C",
						"heightCm": 213,
						"weightKg": 109,
						"rookieAttributes": {
							"shooting": 59,
							"finishing": 84,
							"playmaking": 50,
							"perimeterDefense": 70,
							"interiorDefense": 80,
							"rebounding": 81,
							"athleticism": 70,
							"basketballIq": 66
						},
						"peakOverall": 78,
						"durability": 82,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .58,
							"usageTendency": 53
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1627732",
						"sourceName": "Ben Simmons",
						"sourceSeason": "2017-18",
						"peakSeason": "2020-21",
						"era": "2017s",
						"position": "PF",
						"heightCm": 208,
						"weightKg": 104,
						"rookieAttributes": {
							"shooting": 55,
							"finishing": 79,
							"playmaking": 91,
							"perimeterDefense": 77,
							"interiorDefense": 78,
							"rebounding": 81,
							"athleticism": 74,
							"basketballIq": 80
						},
						"peakOverall": 77,
						"durability": 79,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .2433,
							"rimRate": .5759,
							"usageTendency": 67
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1717",
						"sourceName": "Dirk Nowitzki",
						"sourceSeason": "2005-06",
						"peakSeason": "2006-07",
						"era": "2005s",
						"position": "C",
						"heightCm": 213,
						"weightKg": 111,
						"rookieAttributes": {
							"shooting": 87,
							"finishing": 78,
							"playmaking": 77,
							"perimeterDefense": 62,
							"interiorDefense": 80,
							"rebounding": 83,
							"athleticism": 74,
							"basketballIq": 88
						},
						"peakOverall": 79,
						"durability": 90,
						"tendencies": {
							"threeRate": .171,
							"assistRate": .0735,
							"rimRate": .4945,
							"usageTendency": 85
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1718",
						"sourceName": "Paul Pierce",
						"sourceSeason": "2005-06",
						"peakSeason": "2007-08",
						"era": "2005s",
						"position": "SG",
						"heightCm": 198,
						"weightKg": 104,
						"rookieAttributes": {
							"shooting": 83,
							"finishing": 83,
							"playmaking": 81,
							"perimeterDefense": 73,
							"interiorDefense": 69,
							"rebounding": 73,
							"athleticism": 76,
							"basketballIq": 71
						},
						"peakOverall": 77,
						"durability": 88,
						"tendencies": {
							"threeRate": .2162,
							"assistRate": .1205,
							"rimRate": .4719,
							"usageTendency": 85
						},
						"traits": ["SPACER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1802",
						"sourceName": "Brad Miller",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "C",
						"heightCm": 213,
						"weightKg": 118,
						"rookieAttributes": {
							"shooting": 82,
							"finishing": 81,
							"playmaking": 85,
							"perimeterDefense": 64,
							"interiorDefense": 76,
							"rebounding": 79,
							"athleticism": 74,
							"basketballIq": 82
						},
						"peakOverall": 78,
						"durability": 84,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .127,
							"rimRate": .5305,
							"usageTendency": 66
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1882",
						"sourceName": "Elton Brand",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "SF",
						"heightCm": 203,
						"weightKg": 115,
						"rookieAttributes": {
							"shooting": 74,
							"finishing": 83,
							"playmaking": 73,
							"perimeterDefense": 67,
							"interiorDefense": 84,
							"rebounding": 84,
							"athleticism": 78,
							"basketballIq": 81
						},
						"peakOverall": 78,
						"durability": 79,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0663,
							"rimRate": .58,
							"usageTendency": 82
						},
						"traits": ["RIM_PROTECTOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1885",
						"sourceName": "Lamar Odom",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "C",
						"heightCm": 208,
						"weightKg": 104,
						"rookieAttributes": {
							"shooting": 82,
							"finishing": 79,
							"playmaking": 86,
							"perimeterDefense": 64,
							"interiorDefense": 76,
							"rebounding": 81,
							"athleticism": 75,
							"basketballIq": 81
						},
						"peakOverall": 78,
						"durability": 91,
						"tendencies": {
							"threeRate": .2328,
							"assistRate": .1365,
							"rimRate": .4636,
							"usageTendency": 66
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1890",
						"sourceName": "Shawn Marion",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "SF",
						"heightCm": 201,
						"weightKg": 103,
						"rookieAttributes": {
							"shooting": 80,
							"finishing": 79,
							"playmaking": 63,
							"perimeterDefense": 77,
							"interiorDefense": 83,
							"rebounding": 88,
							"athleticism": 81,
							"basketballIq": 86
						},
						"peakOverall": 80,
						"durability": 90,
						"tendencies": {
							"threeRate": .213,
							"assistRate": .05,
							"rimRate": .4735,
							"usageTendency": 77
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1905",
						"sourceName": "Andrei Kirilenko",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "SF",
						"heightCm": 206,
						"weightKg": 102,
						"rookieAttributes": {
							"shooting": 75,
							"finishing": 81,
							"playmaking": 81,
							"perimeterDefense": 75,
							"interiorDefense": 84,
							"rebounding": 79,
							"athleticism": 82,
							"basketballIq": 72
						},
						"peakOverall": 79,
						"durability": 80,
						"tendencies": {
							"threeRate": .1604,
							"assistRate": .1141,
							"rimRate": .4998,
							"usageTendency": 66
						},
						"traits": ["RIM_PROTECTOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:1938",
						"sourceName": "Manu Ginobili",
						"sourceSeason": "2005-06",
						"peakSeason": "2006-07",
						"era": "2005s",
						"position": "SG",
						"heightCm": 198,
						"weightKg": 93,
						"rookieAttributes": {
							"shooting": 86,
							"finishing": 81,
							"playmaking": 85,
							"perimeterDefense": 78,
							"interiorDefense": 68,
							"rebounding": 62,
							"athleticism": 75,
							"basketballIq": 88
						},
						"peakOverall": 79,
						"durability": 85,
						"tendencies": {
							"threeRate": .3204,
							"assistRate": .129,
							"rimRate": .4198,
							"usageTendency": 66
						},
						"traits": ["SPACER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:200794",
						"sourceName": "Paul Millsap",
						"sourceSeason": "2006-07",
						"peakSeason": "2014-15",
						"era": "2006s",
						"position": "SF",
						"heightCm": 203,
						"weightKg": 117,
						"rookieAttributes": {
							"shooting": 72,
							"finishing": 81,
							"playmaking": 59,
							"perimeterDefense": 76,
							"interiorDefense": 82,
							"rebounding": 88,
							"athleticism": 66,
							"basketballIq": 74
						},
						"peakOverall": 79,
						"durability": 87,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .58,
							"usageTendency": 53
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:201149",
						"sourceName": "Joakim Noah",
						"sourceSeason": "2007-08",
						"peakSeason": "2013-14",
						"era": "2007s",
						"position": "PF",
						"heightCm": 211,
						"weightKg": 105,
						"rookieAttributes": {
							"shooting": 58,
							"finishing": 77,
							"playmaking": 63,
							"perimeterDefense": 76,
							"interiorDefense": 80,
							"rebounding": 84,
							"athleticism": 68,
							"basketballIq": 65
						},
						"peakOverall": 77,
						"durability": 77,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0531,
							"rimRate": .58,
							"usageTendency": 53
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:201188",
						"sourceName": "Marc Gasol",
						"sourceSeason": "2008-09",
						"peakSeason": "2010-11",
						"era": "2008s",
						"position": "C",
						"heightCm": 216,
						"weightKg": 120,
						"rookieAttributes": {
							"shooting": 61,
							"finishing": 85,
							"playmaking": 65,
							"perimeterDefense": 67,
							"interiorDefense": 80,
							"rebounding": 85,
							"athleticism": 70,
							"basketballIq": 54
						},
						"peakOverall": 78,
						"durability": 88,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0554,
							"rimRate": .58,
							"usageTendency": 61
						},
						"traits": ["SLASHER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:201588",
						"sourceName": "George Hill",
						"sourceSeason": "2008-09",
						"peakSeason": "2014-15",
						"era": "2008s",
						"position": "PG",
						"heightCm": 188,
						"weightKg": 82,
						"rookieAttributes": {
							"shooting": 66,
							"finishing": 63,
							"playmaking": 82,
							"perimeterDefense": 73,
							"interiorDefense": 69,
							"rebounding": 62,
							"athleticism": 61,
							"basketballIq": 75
						},
						"peakOverall": 78,
						"durability": 83,
						"tendencies": {
							"threeRate": .1875,
							"assistRate": .1091,
							"rimRate": .4862,
							"usageTendency": 51
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:201933",
						"sourceName": "Blake Griffin",
						"sourceSeason": "2010-11",
						"peakSeason": "2014-15",
						"era": "2010s",
						"position": "C",
						"heightCm": 208,
						"weightKg": 114,
						"rookieAttributes": {
							"shooting": 69,
							"finishing": 80,
							"playmaking": 79,
							"perimeterDefense": 63,
							"interiorDefense": 73,
							"rebounding": 90,
							"athleticism": 71,
							"basketballIq": 69
						},
						"peakOverall": 78,
						"durability": 82,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .1003,
							"rimRate": .5711,
							"usageTendency": 78
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:202326",
						"sourceName": "DeMarcus Cousins",
						"sourceSeason": "2010-11",
						"peakSeason": "2017-18",
						"era": "2010s",
						"position": "PF",
						"heightCm": 211,
						"weightKg": 122,
						"rookieAttributes": {
							"shooting": 58,
							"finishing": 64,
							"playmaking": 70,
							"perimeterDefense": 73,
							"interiorDefense": 80,
							"rebounding": 90,
							"athleticism": 70,
							"basketballIq": 55
						},
						"peakOverall": 79,
						"durability": 82,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0877,
							"rimRate": .5719,
							"usageTendency": 65
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:202681",
						"sourceName": "Kyrie Irving",
						"sourceSeason": "2011-12",
						"peakSeason": "2018-19",
						"era": "2011s",
						"position": "PG",
						"heightCm": 190,
						"weightKg": 87,
						"rookieAttributes": {
							"shooting": 86,
							"finishing": 77,
							"playmaking": 88,
							"perimeterDefense": 72,
							"interiorDefense": 66,
							"rebounding": 62,
							"athleticism": 75,
							"basketballIq": 62
						},
						"peakOverall": 78,
						"durability": 79,
						"tendencies": {
							"threeRate": .2466,
							"assistRate": .177,
							"rimRate": .4567,
							"usageTendency": 72
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:203490",
						"sourceName": "Otto Porter Jr.",
						"sourceSeason": "2013-14",
						"peakSeason": "2021-22",
						"era": "2013s",
						"position": "SF",
						"heightCm": 203,
						"weightKg": 90,
						"rookieAttributes": {
							"shooting": 57,
							"finishing": 54,
							"playmaking": 52,
							"perimeterDefense": 64,
							"interiorDefense": 58,
							"rebounding": 74,
							"athleticism": 56,
							"basketballIq": 63
						},
						"peakOverall": 77,
						"durability": 74,
						"tendencies": {
							"threeRate": .24,
							"assistRate": .05,
							"rimRate": .46,
							"usageTendency": 45
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2200",
						"sourceName": "Pau Gasol",
						"sourceSeason": "2005-06",
						"peakSeason": "2008-09",
						"era": "2005s",
						"position": "C",
						"heightCm": 213,
						"weightKg": 109,
						"rookieAttributes": {
							"shooting": 69,
							"finishing": 82,
							"playmaking": 84,
							"perimeterDefense": 60,
							"interiorDefense": 83,
							"rebounding": 82,
							"athleticism": 75,
							"basketballIq": 83
						},
						"peakOverall": 79,
						"durability": 86,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .1173,
							"rimRate": .5733,
							"usageTendency": 75
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2222",
						"sourceName": "Gerald Wallace",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "SF",
						"heightCm": 201,
						"weightKg": 98,
						"rookieAttributes": {
							"shooting": 74,
							"finishing": 86,
							"playmaking": 64,
							"perimeterDefense": 79,
							"interiorDefense": 83,
							"rebounding": 80,
							"athleticism": 84,
							"basketballIq": 66
						},
						"peakOverall": 77,
						"durability": 84,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .5379,
							"usageTendency": 66
						},
						"traits": ["SLASHER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2403",
						"sourceName": "Nene",
						"sourceSeason": "2005-06",
						"peakSeason": "2009-10",
						"era": "2005s",
						"position": "PF",
						"heightCm": 211,
						"weightKg": 122,
						"rookieAttributes": {
							"shooting": 61,
							"finishing": 60,
							"playmaking": 59,
							"perimeterDefense": 64,
							"interiorDefense": 62,
							"rebounding": 59,
							"athleticism": 70,
							"basketballIq": 59
						},
						"peakOverall": 77,
						"durability": 78,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .58,
							"usageTendency": 42
						},
						"traits": ["SLASHER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2547",
						"sourceName": "Chris Bosh",
						"sourceSeason": "2005-06",
						"peakSeason": "2007-08",
						"era": "2005s",
						"position": "C",
						"heightCm": 208,
						"weightKg": 104,
						"rookieAttributes": {
							"shooting": 64,
							"finishing": 83,
							"playmaking": 71,
							"perimeterDefense": 62,
							"interiorDefense": 79,
							"rebounding": 85,
							"athleticism": 76,
							"basketballIq": 71
						},
						"peakOverall": 78,
						"durability": 87,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .0662,
							"rimRate": .5735,
							"usageTendency": 78
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2548",
						"sourceName": "Dwyane Wade",
						"sourceSeason": "2005-06",
						"peakSeason": "2008-09",
						"era": "2005s",
						"position": "PG",
						"heightCm": 193,
						"weightKg": 96,
						"rookieAttributes": {
							"shooting": 70,
							"finishing": 84,
							"playmaking": 89,
							"perimeterDefense": 77,
							"interiorDefense": 72,
							"rebounding": 67,
							"athleticism": 80,
							"basketballIq": 86
						},
						"peakOverall": 78,
						"durability": 86,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .1736,
							"rimRate": .5534,
							"usageTendency": 86
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2561",
						"sourceName": "David West",
						"sourceSeason": "2005-06",
						"peakSeason": "2016-17",
						"era": "2005s",
						"position": "SF",
						"heightCm": 206,
						"weightKg": 109,
						"rookieAttributes": {
							"shooting": 70,
							"finishing": 76,
							"playmaking": 61,
							"perimeterDefense": 65,
							"interiorDefense": 78,
							"rebounding": 81,
							"athleticism": 74,
							"basketballIq": 66
						},
						"peakOverall": 78,
						"durability": 90,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .5764,
							"usageTendency": 69
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2730",
						"sourceName": "Dwight Howard",
						"sourceSeason": "2005-06",
						"peakSeason": "2006-07",
						"era": "2005s",
						"position": "C",
						"heightCm": 211,
						"weightKg": 120,
						"rookieAttributes": {
							"shooting": 61,
							"finishing": 86,
							"playmaking": 57,
							"perimeterDefense": 64,
							"interiorDefense": 83,
							"rebounding": 92,
							"athleticism": 74,
							"basketballIq": 66
						},
						"peakOverall": 77,
						"durability": 88,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .05,
							"rimRate": .58,
							"usageTendency": 67
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2738",
						"sourceName": "Andre Iguodala",
						"sourceSeason": "2005-06",
						"peakSeason": "2011-12",
						"era": "2005s",
						"position": "SG",
						"heightCm": 198,
						"weightKg": 94,
						"rookieAttributes": {
							"shooting": 82,
							"finishing": 86,
							"playmaking": 77,
							"perimeterDefense": 76,
							"interiorDefense": 65,
							"rebounding": 68,
							"athleticism": 75,
							"basketballIq": 73
						},
						"peakOverall": 78,
						"durability": 85,
						"tendencies": {
							"threeRate": .2262,
							"assistRate": .0824,
							"rimRate": .4669,
							"usageTendency": 62
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:2746",
						"sourceName": "Josh Smith",
						"sourceSeason": "2005-06",
						"peakSeason": "2011-12",
						"era": "2005s",
						"position": "SF",
						"heightCm": 206,
						"weightKg": 102,
						"rookieAttributes": {
							"shooting": 68,
							"finishing": 68,
							"playmaking": 73,
							"perimeterDefense": 66,
							"interiorDefense": 83,
							"rebounding": 77,
							"athleticism": 73,
							"basketballIq": 58
						},
						"peakOverall": 78,
						"durability": 88,
						"tendencies": {
							"threeRate": .1443,
							"assistRate": .075,
							"rimRate": .5078,
							"usageTendency": 60
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:467",
						"sourceName": "Jason Kidd",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "PG",
						"heightCm": 193,
						"weightKg": 95,
						"rookieAttributes": {
							"shooting": 78,
							"finishing": 66,
							"playmaking": 93,
							"perimeterDefense": 78,
							"interiorDefense": 71,
							"rebounding": 77,
							"athleticism": 77,
							"basketballIq": 86
						},
						"peakOverall": 78,
						"durability": 93,
						"tendencies": {
							"threeRate": .4336,
							"assistRate": .2258,
							"rimRate": .3632,
							"usageTendency": 63
						},
						"traits": ["PRIMARY_CREATOR"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:708",
						"sourceName": "Kevin Garnett",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "C",
						"heightCm": 211,
						"weightKg": 100,
						"rookieAttributes": {
							"shooting": 73,
							"finishing": 84,
							"playmaking": 83,
							"perimeterDefense": 73,
							"interiorDefense": 83,
							"rebounding": 90,
							"athleticism": 80,
							"basketballIq": 78
						},
						"peakOverall": 80,
						"durability": 84,
						"tendencies": {
							"threeRate": .12,
							"assistRate": .1054,
							"rimRate": .5673,
							"usageTendency": 77
						},
						"traits": ["REBOUNDER"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:739",
						"sourceName": "Rasheed Wallace",
						"sourceSeason": "2005-06",
						"peakSeason": "2005-06",
						"era": "2005s",
						"position": "PF",
						"heightCm": 211,
						"weightKg": 104,
						"rookieAttributes": {
							"shooting": 80,
							"finishing": 67,
							"playmaking": 77,
							"perimeterDefense": 69,
							"interiorDefense": 82,
							"rebounding": 78,
							"athleticism": 75,
							"basketballIq": 91
						},
						"peakOverall": 77,
						"durability": 86,
						"tendencies": {
							"threeRate": .406,
							"assistRate": .0663,
							"rimRate": .377,
							"usageTendency": 66
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					},
					{
						"sourcePlayerId": "nba:977",
						"sourceName": "Kobe Bryant",
						"sourceSeason": "2005-06",
						"peakSeason": "2007-08",
						"era": "2005s",
						"position": "SG",
						"heightCm": 198,
						"weightKg": 100,
						"rookieAttributes": {
							"shooting": 82,
							"finishing": 75,
							"playmaking": 83,
							"perimeterDefense": 76,
							"interiorDefense": 66,
							"rebounding": 63,
							"athleticism": 78,
							"basketballIq": 86
						},
						"peakOverall": 78,
						"durability": 86,
						"tendencies": {
							"threeRate": .239,
							"assistRate": .1098,
							"rimRate": .4605,
							"usageTendency": 95
						},
						"traits": ["TWO_WAY"],
						"eligible": true
					}
				],
				"positionModelVersion": "nba2k27-primary-secondary-v1+nba2k27-position-overrides-2026-10-20.1"
			},
			players
		};
	})();
	d["expandedHistoricalPlayers"] = (function() {
		const players = [
			[
				"1ofq",
				"David Thompson",
				0,
				193,
				88,
				95,
				82,
				"stmpjjxy",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"p4",
				"Chris Mullin",
				1,
				201,
				91,
				94,
				95,
				"zcirbTow",
				"2K27 All-Time Golden State Warriors"
			],
			[
				"1nit",
				"Dennis Johnson",
				2,
				193,
				84,
				94,
				85,
				"m^tueKpx",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1oku",
				"Jojo White",
				3,
				191,
				86,
				94,
				96,
				"s`zoX6rx",
				"2K27 All-Time Boston Celtics"
			],
			[
				"lq",
				"Mitch Richmond",
				0,
				196,
				98,
				94,
				94,
				"yjljYUrr",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"1nwa",
				"Sidney Moncrief",
				4,
				191,
				82,
				94,
				82,
				"pjnwbaxx",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"1n5t",
				"Alex English",
				5,
				201,
				86,
				93,
				83,
				"ttjjeisr",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"cuz2",
				"Artis Gilmore",
				6,
				218,
				109,
				93,
				81,
				"bqJ^z{hq",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"cuyt",
				"Bob Lanier",
				6,
				211,
				113,
				93,
				82,
				"ioTWp|eo",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"23u",
				"Dwight Howard",
				6,
				211,
				120,
				93,
				86,
				"QuFk||tw",
				"2K27 All-Time Orlando Magic"
			],
			[
				"6v",
				"Joe Dumars",
				4,
				191,
				86,
				93,
				79,
				"wZpx]Vpz",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"oz",
				"Mark Price",
				2,
				183,
				77,
				93,
				85,
				"{QvhEDgt",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1nhl",
				"Dan Issel",
				7,
				206,
				110,
				92,
				83,
				"ooQWnygp",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"1npc",
				"Lafayette Lever",
				2,
				191,
				77,
				92,
				83,
				"n[wxUgou",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"1njc",
				"Marques Johnson",
				1,
				201,
				99,
				92,
				94,
				"srhn`hsu",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"1n12",
				"Mel Daniels",
				8,
				206,
				100,
				92,
				73,
				"^vcct|od",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"1nc6",
				"Richie Guerin",
				4,
				193,
				88,
				92,
				81,
				"ugoo`kvv",
				"2K27 All-Time New York Knicks"
			],
			[
				"1n14",
				"Adrian Dantley",
				9,
				196,
				94,
				91,
				82,
				"rtlm`etv",
				"2K27 All-Time Utah Jazz"
			],
			[
				"4awe",
				"Brandon Roy",
				10,
				198,
				104,
				91,
				59,
				"rmlhZPoq",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"1nxh",
				"Calvin Murphy",
				2,
				175,
				84,
				91,
				85,
				"tXxkRAqs",
				"2K27 All-Time Houston Rockets"
			],
			[
				"1ncg",
				"Cliff Hagan",
				1,
				193,
				95,
				91,
				98,
				"vjjmcnnr",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"r7",
				"Jermaine O'Neal",
				7,
				211,
				116,
				91,
				78,
				"psVRhtjk",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"1ngy",
				"Lou Hudson",
				1,
				196,
				95,
				91,
				82,
				"vkom]Jow",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"1nk9",
				"Bobby Jones",
				5,
				206,
				95,
				90,
				78,
				"YeWxuShq",
				"2K27 All-Time Philadelphia 76ers"
			],
			[
				"pl",
				"Brad Daugherty",
				8,
				213,
				111,
				90,
				75,
				"dnRTiv]q",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"4c46",
				"DeMarcus Cousins",
				6,
				211,
				122,
				90,
				86,
				"os`Wjoer",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"1o2d",
				"Drazen Petrovic",
				0,
				196,
				88,
				90,
				89,
				"{_hkU_fr",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"1ga",
				"Elton Brand",
				11,
				206,
				115,
				90,
				90,
				"mpIUq{gp",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"ln",
				"Glen Rice",
				9,
				201,
				98,
				90,
				84,
				"zhciZUnp",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"1nqk",
				"Maurice Lucas",
				11,
				206,
				104,
				90,
				88,
				"imRkvulp",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"14d",
				"Walter Davis",
				0,
				198,
				88,
				90,
				91,
				"upjgNNmo",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1n5o",
				"Wayne Embry",
				8,
				203,
				109,
				90,
				85,
				"^uPiqyke",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"1gx",
				"Andrei Kirilenko",
				11,
				206,
				107,
				89,
				73,
				"phfnpqnr",
				"2K27 All-Time Utah Jazz"
			],
			[
				"1nm8",
				"Bernard King",
				9,
				201,
				93,
				89,
				79,
				"prjhYSrq",
				"2K27 All-Time New York Knicks"
			],
			[
				"1nqc",
				"Bob Love",
				11,
				203,
				109,
				89,
				85,
				"qqSYijho",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"1mqu",
				"Byron Beck",
				11,
				206,
				102,
				89,
				80,
				"lp`aiwkl",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"1o9d",
				"Charlie Scott",
				2,
				196,
				79,
				89,
				82,
				"sgom]Xpr",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"4d",
				"Derek Harper",
				2,
				193,
				84,
				89,
				81,
				"qWtsQ@kw",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"68",
				"Eddie Jones",
				0,
				198,
				86,
				89,
				88,
				"uchy_Fpv",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"1npg",
				"Freddie Lewis",
				2,
				183,
				79,
				89,
				92,
				"rXsmL6os",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"1na8",
				"Gail Goodrich",
				4,
				185,
				77,
				89,
				97,
				"yYujLTgq",
				"2K27 All-Time Los Angeles Lakers"
			],
			[
				"1nto",
				"George McGinnis",
				7,
				203,
				107,
				89,
				90,
				"opS^dzdh",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"1olx",
				"Gus Williams",
				3,
				188,
				79,
				89,
				86,
				"oXsoMGpr",
				"2K27 All-Time Oklahoma City Thunder"
			],
			[
				"1oat",
				"Jack Sikma",
				6,
				211,
				104,
				89,
				88,
				"olQZsvdq",
				"2K27 All-Time Oklahoma City Thunder"
			],
			[
				"d1",
				"Jamal Mashburn",
				5,
				203,
				109,
				89,
				72,
				"tked]Ynm",
				"2K27 All-Time New Orleans Pelicans"
			],
			[
				"1obh",
				"Jerry Sloan",
				0,
				196,
				82,
				89,
				88,
				"m`gx_bov",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"jr",
				"Jerry Stackhouse",
				0,
				198,
				99,
				89,
				80,
				"togi`Gqq",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"3q",
				"Kevin Johnson",
				3,
				185,
				96,
				89,
				85,
				"rathSIls",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1ohw",
				"Kiki Vandeweghe",
				5,
				203,
				100,
				89,
				81,
				"tdgb^Zmq",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"4aww",
				"Kyle Lowry",
				3,
				183,
				93,
				89,
				79,
				"rTqlYJou",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"1n0z",
				"Lou Dampier",
				2,
				183,
				77,
				89,
				95,
				"sWslcQms",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"1f",
				"Mahmoud Abdul-Rauf",
				2,
				185,
				73,
				89,
				92,
				"u_l]C=gj",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"1n4n",
				"Mark Eaton",
				6,
				224,
				125,
				89,
				86,
				"Rb9V|yUm",
				"2K27 All-Time Utah Jazz"
			],
			[
				"1o87",
				"Ralph Sampson",
				8,
				224,
				103,
				89,
				99,
				"diJYop_l",
				"2K27 All-Time Houston Rockets"
			],
			[
				"1ob1",
				"Ralph Simpson",
				0,
				196,
				91,
				89,
				82,
				"rejeULpk",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"4m",
				"Ron Harper",
				2,
				198,
				84,
				89,
				84,
				"o`pvXMmv",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"1ned",
				"Spencer Haywood",
				12,
				203,
				102,
				89,
				79,
				"psO[lzjo",
				"2K27 All-Time Oklahoma City Thunder"
			],
			[
				"14w",
				"Tom Chambers",
				11,
				208,
				100,
				89,
				90,
				"rrRVgtil",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1nek",
				"Tom Heinsohn",
				7,
				201,
				99,
				89,
				81,
				"seU`pshu",
				"2K27 All-Time Boston Celtics"
			],
			[
				"1n81",
				"World Free",
				2,
				188,
				84,
				89,
				82,
				"vcqeQDpo",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"j2",
				"Antonio McDyess",
				7,
				206,
				102,
				88,
				83,
				"cr@Xntdm",
				"2K27 All-Time Denver Nuggets"
			],
			[
				"jx",
				"Arvydas Sabonis",
				8,
				221,
				127,
				88,
				83,
				"reZQloXr",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"1ngu",
				"Bailey Howell",
				11,
				201,
				95,
				88,
				91,
				"mlWcfufk",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"1n10",
				"Bob Dandridge",
				1,
				198,
				88,
				88,
				85,
				"rkik[blt",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"aba:bob-netolicky",
				"Bob Netolicky",
				7,
				206,
				100,
				88,
				84,
				"foZ_mygo",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"c1",
				"Buck Williams",
				7,
				203,
				98,
				88,
				85,
				"^kIYoxex",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"1vi",
				"Carlos Boozer",
				12,
				206,
				121,
				88,
				78,
				"coJSbx`h",
				"2K27 All-Time Utah Jazz"
			],
			[
				"1uu",
				"Caron Butler",
				9,
				201,
				103,
				88,
				86,
				"uef`RIhj",
				"2K27 All-Time Washington Wizards"
			],
			[
				"2x",
				"Dan Majerle",
				0,
				198,
				98,
				88,
				85,
				"rafs`Tps",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"py",
				"Derrick Coleman",
				7,
				208,
				104,
				88,
				82,
				"rmNYosaq",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"1ohq",
				"Dick Van Arsdale",
				0,
				196,
				95,
				88,
				94,
				"u_gueVit",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1muo",
				"Fred Brown",
				2,
				191,
				88,
				88,
				79,
				"vXneWJjl",
				"2K27 All-Time Oklahoma City Thunder"
			],
			[
				"ky",
				"Jim Jackson",
				0,
				198,
				100,
				88,
				95,
				"tkjj[Uor",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"1mw9",
				"Joe Caldwell",
				0,
				196,
				88,
				88,
				81,
				"ohjr`Qqs",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"8t",
				"John Starks",
				4,
				191,
				82,
				88,
				88,
				"r_jv[Urx",
				"2K27 All-Time New York Knicks"
			],
			[
				"20",
				"Kenny Anderson",
				3,
				183,
				76,
				88,
				88,
				"rYyfE;dq",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"pd",
				"Larry Johnson",
				11,
				198,
				117,
				88,
				88,
				"smc[cogq",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"1nlq",
				"Larry Kenon",
				9,
				206,
				93,
				88,
				73,
				"mh_ogpjq",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"1nxx",
				"Larry Nance",
				5,
				208,
				93,
				88,
				78,
				"lpNklsmn",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1mnk",
				"Mark Aguirre",
				5,
				198,
				105,
				88,
				86,
				"psfgf`nm",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"1gp",
				"Metta World Peace",
				9,
				198,
				111,
				88,
				84,
				"i^bzfPrk",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"ju",
				"Michael Finley",
				1,
				201,
				98,
				88,
				86,
				"tkbbYYml",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"1lk",
				"Michael Redd",
				0,
				198,
				100,
				88,
				94,
				"vagdYDgm",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"1okk",
				"Paul Westphal",
				4,
				193,
				89,
				88,
				82,
				"t_moLTjq",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1mxu",
				"Phil Chenier",
				4,
				191,
				82,
				88,
				81,
				"uZoiNKgp",
				"2K27 All-Time Washington Wizards"
			],
			[
				"1oc8",
				"Randy Smith",
				0,
				191,
				82,
				88,
				81,
				"obnkNFlk",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"1ms0",
				"Rolando Blackman",
				10,
				198,
				86,
				88,
				85,
				"ugjj[Opr",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"1oge",
				"Rudy Tomjanovich",
				5,
				203,
				99,
				88,
				85,
				"sj_hgojq",
				"2K27 All-Time Houston Rockets"
			],
			[
				"5s",
				"Sam Cassell",
				2,
				191,
				84,
				88,
				95,
				"qYsbPDen",
				"2K27 All-Time Minnesota Timberwolves"
			],
			[
				"1n7a",
				"Sleepy Floyd",
				2,
				191,
				77,
				88,
				80,
				"r_xdH8mo",
				"2K27 All-Time Golden State Warriors"
			],
			[
				"57",
				"Terry Cummings",
				7,
				206,
				100,
				88,
				97,
				"dpWajngl",
				"2K27 1984-85 Milwaukee Bucks"
			],
			[
				"9f",
				"Tom Gugliotta",
				11,
				208,
				109,
				88,
				83,
				"ooY^hlhk",
				"2K27 All-Time Minnesota Timberwolves"
			],
			[
				"3g",
				"Vlade Divac",
				8,
				216,
				110,
				88,
				90,
				"lk^VlyWo",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"1mr4",
				"Walt Bellamy",
				6,
				211,
				102,
				88,
				82,
				"YqGPj|f`",
				"2K27 All-Time Washington Wizards"
			],
			[
				"r8",
				"Zydrunas Ilgauskas",
				6,
				221,
				108,
				88,
				82,
				"nhAOosTl",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1bk",
				"Antawn Jamison",
				11,
				203,
				101,
				87,
				75,
				"okX[elki",
				"2K27 All-Time Washington Wizards"
			],
			[
				"ld",
				"B.J. Armstrong",
				2,
				188,
				79,
				87,
				82,
				"vOsaBChn",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"25d3",
				"Bill Laimbeer",
				8,
				211,
				111,
				87,
				90,
				"qbJYop[m",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"1oir",
				"Chet Walker",
				1,
				198,
				96,
				87,
				85,
				"knhmdkqn",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"1yt",
				"Chris Kaman",
				6,
				213,
				120,
				87,
				84,
				"ijSXlogl",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"co",
				"Chuck Person",
				5,
				203,
				100,
				87,
				79,
				"tjffbfkq",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"96",
				"Danny Manning",
				12,
				208,
				111,
				87,
				90,
				"jpVYnrjk",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"1nbu",
				"Darrell Griffith",
				0,
				193,
				84,
				87,
				70,
				"qgklYOns",
				"2K27 All-Time Utah Jazz"
			],
			[
				"2o",
				"Detlef Schrempf",
				5,
				206,
				97,
				87,
				83,
				"tf_`YOdo",
				"2K27 All-Time Oklahoma City Thunder"
			],
			[
				"1mvx",
				"Don Buse",
				2,
				193,
				86,
				87,
				81,
				"kSrxiAmr",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"1nzr",
				"Don Ohl",
				2,
				191,
				86,
				87,
				83,
				"s^lmUMkt",
				"2K27 All-Time Washington Wizards"
			],
			[
				"1myt",
				"Doug Collins",
				0,
				198,
				82,
				87,
				77,
				"v^gnP@er",
				"2K27 All-Time Philadelphia 76ers"
			],
			[
				"1o2c",
				"Geoff Petrie",
				4,
				193,
				86,
				87,
				80,
				"sbmeZOol",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"8b",
				"Glenn Robinson",
				5,
				201,
				102,
				87,
				75,
				"rnlmjjrs",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"l9",
				"Hersey Hawkins",
				4,
				191,
				86,
				87,
				90,
				"vZjjKGhp",
				"2K27 All-Time Philadelphia 76ers"
			],
			[
				"1olg",
				"Jamaal Wilkes",
				1,
				198,
				86,
				87,
				83,
				"mqgrdhnr",
				"2K27 All-Time Los Angeles Lakers"
			],
			[
				"1o7t",
				"Jeff Ruland",
				8,
				208,
				109,
				87,
				78,
				"foUM`oal",
				"2K27 All-Time Washington Wizards"
			],
			[
				"l4",
				"Jerome Kersey",
				5,
				201,
				98,
				87,
				83,
				"okUnbiqm",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"51",
				"Kenny Smith",
				2,
				191,
				77,
				87,
				85,
				"sXsZI=ji",
				"2K27 All-Time Houston Rockets"
			],
			[
				"1ke",
				"Kenyon Martin",
				7,
				206,
				102,
				87,
				85,
				"llJ[jxna",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"lw",
				"Kevin Willis",
				7,
				213,
				100,
				87,
				90,
				"lm;LnzWf",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"qc",
				"Marcus Camby",
				6,
				211,
				100,
				87,
				81,
				"`e@]xxdc",
				"2K27 2007-08 Denver Nuggets"
			],
			[
				"1mru",
				"Otis Birdsong",
				10,
				191,
				86,
				87,
				83,
				"q]osXTqw",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"m",
				"Rik Smits",
				6,
				224,
				113,
				87,
				88,
				"`^GXjr^k",
				"2K27 All-Time Indiana Pacers"
			],
			[
				"6z",
				"Sean Elliott",
				1,
				203,
				93,
				87,
				78,
				"ug^e]Hgk",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"4bjm",
				"Serge Ibaka",
				7,
				208,
				111,
				87,
				91,
				"hf=bwkjl",
				"2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"1ol4",
				"Sidney Wicks",
				11,
				203,
				102,
				87,
				85,
				"ao]iipkm",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"5u",
				"Terrell Brandon",
				3,
				180,
				82,
				87,
				93,
				"rVqdQOpl",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"9l",
				"Terry Porter",
				2,
				191,
				88,
				87,
				92,
				"tRtlLMkq",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"ck",
				"Vin Baker",
				12,
				208,
				102,
				87,
				89,
				"jmbZjpcs",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"5d",
				"Anthony Mason",
				8,
				201,
				113,
				86,
				88,
				"aljnlhsi",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"1mws",
				"Austin Carr",
				10,
				193,
				86,
				86,
				88,
				"qdchYFll",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1onc",
				"Brian Winters",
				10,
				193,
				84,
				86,
				95,
				"sZhjZVjo",
				"2K27 All-Time Milwaukee Bucks"
			],
			[
				"151",
				"Bruce Bowen",
				1,
				201,
				100,
				86,
				80,
				"pVateEnt",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"1o7z",
				"Campy Russell",
				9,
				203,
				98,
				86,
				78,
				"rbf_QWfl",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"or",
				"Charles Oakley",
				7,
				203,
				102,
				86,
				89,
				"o`KXjyhp",
				"2K27 All-Time New York Knicks"
			],
			[
				"1ne4",
				"Connie Hawkins",
				5,
				203,
				95,
				86,
				75,
				"lregcsmk",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"1gm",
				"Corey Maggette",
				1,
				198,
				99,
				86,
				79,
				"qgeg_Opk",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"l1",
				"Damon Stoudamire",
				3,
				178,
				78,
				86,
				72,
				"sQwUBFjh",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"1o7d",
				"Dan Roundfield",
				7,
				203,
				93,
				86,
				90,
				"_oZlorqg",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"je",
				"Eddie Johnson",
				0,
				201,
				98,
				86,
				88,
				"odih]Pop",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"1nrr",
				"Jack Marin",
				1,
				201,
				91,
				86,
				88,
				"p^hmhjnm",
				"2K27 All-Time Washington Wizards"
			],
			[
				"1oau",
				"James Silas",
				10,
				185,
				82,
				86,
				77,
				"tVofLVkr",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"39",
				"Jeff Malone",
				0,
				193,
				93,
				86,
				91,
				"ric`JOji",
				"2K27 All-Time Washington Wizards"
			],
			[
				"24a",
				"Josh Smith",
				11,
				206,
				102,
				86,
				83,
				"epXtvrqg",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"15k",
				"Keith Van Horn",
				5,
				208,
				100,
				86,
				73,
				"te_XOhce",
				"2K27 All-Time Brooklyn Nets"
			],
			[
				"1ogx",
				"Kelly Tripucka",
				0,
				198,
				100,
				86,
				89,
				"u^efVShm",
				"2K27 All-Time Detroit Pistons"
			],
			[
				"1mzq",
				"Larry Costello",
				2,
				185,
				84,
				86,
				90,
				"iRqnXGlm",
				"2K27 All-Time Philadelphia 76ers"
			],
			[
				"1mxt",
				"Maurice Cheeks",
				2,
				185,
				82,
				86,
				90,
				"iRpy`Bpr",
				"2K27 All-Time Philadelphia 76ers"
			],
			[
				"1mzg",
				"Michael Cooper",
				4,
				196,
				77,
				86,
				97,
				"h``vgHkk",
				"2K27 All-Time Los Angeles Lakers"
			],
			[
				"1nvz",
				"Mike Mitchell",
				1,
				201,
				98,
				86,
				93,
				"ok``Y_oe",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"8e",
				"Mookie Blaylock",
				2,
				185,
				86,
				86,
				96,
				"mPnubVnl",
				"2K27 All-Time Atlanta Hawks"
			],
			[
				"1nyx",
				"Norm Nixon",
				3,
				188,
				77,
				86,
				86,
				"oZphPJmn",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"1ohy",
				"Norm Van Lier",
				2,
				193,
				78,
				86,
				81,
				"cQe{gHoo",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"p1",
				"Otis Thorpe",
				7,
				208,
				112,
				86,
				97,
				"`m@Yhr]l",
				"2K27 All-Time Houston Rockets"
			],
			[
				"1oaj",
				"Purvis Short",
				1,
				201,
				95,
				86,
				80,
				"rlcdXPkl",
				"2K27 All-Time Golden State Warriors"
			],
			[
				"1ofa",
				"Reggie Theus",
				2,
				201,
				88,
				86,
				82,
				"nisfTKlo",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"q2",
				"Rony Seikaly",
				6,
				211,
				104,
				86,
				76,
				"hlHVrvbq",
				"2K27 All-Time Miami Heat"
			],
			[
				"1nny",
				"Sam Lacey",
				8,
				206,
				107,
				86,
				76,
				"YpJUqvcm",
				"2K27 All-Time Sacramento Kings"
			],
			[
				"qd",
				"Shareef Abdur-Rahim",
				11,
				206,
				102,
				86,
				89,
				"sm]Zjrco",
				"2K27 All-Time Memphis Grizzlies"
			],
			[
				"1fb",
				"Thurl Bailey",
				11,
				211,
				98,
				86,
				85,
				"hlb_a_jn",
				"2K27 All-Time Utah Jazz"
			],
			[
				"1o6h",
				"Truck Robinson",
				12,
				201,
				102,
				86,
				77,
				"ioMUhwih",
				"2K27 All-Time Utah Jazz"
			],
			[
				"1mnf",
				"Alvan Adams",
				8,
				206,
				95,
				85,
				76,
				"ikJUntco",
				"2K27 All-Time Phoenix Suns"
			],
			[
				"5x",
				"Antonio Davis",
				8,
				206,
				98,
				85,
				80,
				"`lDYnr`m",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"a3",
				"Christian Laettner",
				7,
				211,
				107,
				85,
				85,
				"lgMNinWj",
				"2K27 All-Time Minnesota Timberwolves"
			],
			[
				"5t",
				"Dell Curry",
				0,
				196,
				95,
				85,
				79,
				"wSlhNNiq",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"s",
				"Doug West",
				0,
				198,
				91,
				85,
				89,
				"pgg`TIil",
				"2K27 All-Time Minnesota Timberwolves"
			],
			[
				"7i",
				"Horace Grant",
				7,
				208,
				98,
				85,
				86,
				"_aEWpxfn",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"1n3b",
				"James Donaldson",
				6,
				218,
				125,
				85,
				82,
				"XkK^psef",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"1o1n",
				"Jim Paxson",
				4,
				198,
				91,
				85,
				82,
				"ofooWTot",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"an",
				"Kendall Gill",
				0,
				196,
				91,
				85,
				90,
				"nghn^Pow",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"b8",
				"Kevin Duckworth",
				8,
				213,
				125,
				85,
				85,
				"he:OgrTi",
				"2K27 All-Time Portland Trail Blazers"
			],
			[
				"1ky",
				"Morris Peterson",
				0,
				201,
				98,
				85,
				82,
				"rcbj_Noo",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"4x",
				"Muggsy Bogues",
				2,
				160,
				65,
				85,
				90,
				"tOyZ=Ejg",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"2q",
				"Nick Anderson",
				0,
				198,
				93,
				85,
				79,
				"s`ci[Pmm",
				"2K27 All-Time Orlando Magic"
			],
			[
				"1o3b",
				"Paul Pressey",
				0,
				196,
				84,
				85,
				92,
				"fegp^Uoo",
				"2K27 1984-85 Milwaukee Bucks"
			],
			[
				"3c",
				"Steven Smith",
				0,
				201,
				91,
				85,
				84,
				"t`ddWIep",
				"2K27 All-Time Miami Heat"
			],
			[
				"at",
				"Toni Kukoc",
				5,
				211,
				87,
				85,
				79,
				"pb`g[Pas",
				"2K27 All-Time Chicago Bulls"
			],
			[
				"1gf",
				"Wally Szczerbiak",
				1,
				201,
				111,
				85,
				77,
				"vWf^JM`r",
				"2K27 All-Time Minnesota Timberwolves"
			],
			[
				"4aw9",
				"Andrea Bargnani",
				8,
				213,
				113,
				84,
				80,
				"ogSTlfgf",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"1oca",
				"Bingo Smith",
				0,
				196,
				98,
				84,
				93,
				"sbecUKhj",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1n1g",
				"Brad Davis",
				3,
				191,
				82,
				84,
				85,
				"nUpgM=ht",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"kf",
				"Bryant Reeves",
				6,
				213,
				125,
				84,
				83,
				"fhVQffaj",
				"2K27 All-Time Memphis Grizzlies"
			],
			[
				"3p",
				"David Wesley",
				10,
				183,
				86,
				84,
				74,
				"tWjePRjm",
				"2K27 All-Time New Orleans Pelicans"
			],
			[
				"5c",
				"Dennis Scott",
				1,
				203,
				104,
				84,
				88,
				"v[UdUEbj",
				"2K27 All-Time Orlando Magic"
			],
			[
				"d2",
				"Doc Rivers",
				2,
				193,
				84,
				84,
				94,
				"_TroWElp",
				"2K27 1985-86 Atlanta Hawks"
			],
			[
				"1l",
				"Doug Christie",
				0,
				198,
				91,
				84,
				77,
				"s[imXQfo",
				"2K27 All-Time Toronto Raptors"
			],
			[
				"1pq",
				"Gerald Wallace",
				5,
				201,
				100,
				84,
				73,
				"i_axjdmh",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"4c4z",
				"Hassan Whiteside",
				6,
				213,
				120,
				84,
				66,
				"Yd@Vuz_j",
				"2K27 All-Time Miami Heat"
			],
			[
				"1bn",
				"Jason Williams",
				3,
				185,
				86,
				84,
				79,
				"lNwaEAcg",
				"2K27 All-Time Memphis Grizzlies"
			],
			[
				"4c5z",
				"Jeremy Lin",
				2,
				191,
				91,
				84,
				58,
				"mRojKHjj",
				"2K27 2011-12 New York Knicks"
			],
			[
				"1my0",
				"Jim Chones",
				8,
				211,
				100,
				84,
				80,
				"]nDQlpUp",
				"2K27 All-Time Cleveland Cavaliers"
			],
			[
				"1nwh",
				"Johnny Moore",
				3,
				193,
				79,
				84,
				80,
				"jNvhJKgl",
				"2K27 All-Time San Antonio Spurs"
			],
			[
				"1zg",
				"Josh Howard",
				0,
				201,
				95,
				84,
				65,
				"leZj_`ki",
				"2K27 All-Time Dallas Mavericks"
			],
			[
				"2c",
				"Latrell Sprewell",
				9,
				196,
				86,
				84,
				89,
				"killYTop",
				"2K27 1998-99 New York Knicks"
			],
			[
				"3s",
				"P.J. Brown",
				7,
				216,
				109,
				84,
				92,
				"ScB`qucf",
				"2K27 1996-97 Miami Heat"
			],
			[
				"4bjj",
				"Ryan Anderson",
				12,
				208,
				109,
				84,
				78,
				"weFJ_^Mh",
				"2K27 All-Time New Orleans Pelicans"
			],
			[
				"2t",
				"Scott Skiles",
				3,
				185,
				82,
				84,
				77,
				"qSsaREgi",
				"2K27 All-Time Orlando Magic"
			],
			[
				"1ny1",
				"Swen Nater",
				8,
				211,
				109,
				84,
				82,
				"`lJWqxec",
				"2K27 All-Time Los Angeles Clippers"
			],
			[
				"1p3",
				"Tyson Chandler",
				6,
				216,
				109,
				84,
				80,
				"KfB_tsbk",
				"2K27 2011-12 New York Knicks"
			],
			[
				"1c5",
				"Al Harrington",
				7,
				206,
				104,
				83,
				94,
				"nd[]adfi",
				"2K27 2006-07 Golden State Warriors"
			],
			[
				"9t",
				"Darrell Armstrong",
				3,
				183,
				80,
				83,
				80,
				"nUp`H?gh",
				"2K27 All-Time Orlando Magic"
			],
			[
				"4b79",
				"Greg Oden",
				6,
				213,
				124,
				83,
				80,
				"Ri6KpvX]",
				"2K27 2009-10 Portland Trail Blazers"
			],
			[
				"4bjn",
				"Nicolas Batum",
				1,
				203,
				91,
				83,
				91,
				"obhe[Ugl",
				"2K27 2009-10 Portland Trail Blazers"
			],
			[
				"4awg",
				"Rudy Gay",
				9,
				203,
				104,
				83,
				76,
				"of^WSUad",
				"2K27 All-Time Memphis Grizzlies"
			],
			[
				"16o",
				"Stephen Jackson",
				9,
				203,
				104,
				83,
				76,
				"nci`XUck",
				"2K27 All-Time Charlotte Hornets"
			],
			[
				"3t",
				"Vernon Maxwell",
				0,
				193,
				86,
				83,
				76,
				"n[mkTRml",
				"2K27 All-Time Houston Rockets"
			],
			[
				"pk",
				"A.C. Green",
				7,
				206,
				100,
				82,
				94,
				"abF]hpad",
				"2K27 1986-87 Los Angeles Lakers"
			],
			[
				"2",
				"Byron Scott",
				4,
				191,
				88,
				82,
				94,
				"q`dbOEjd",
				"2K27 1986-87 Los Angeles Lakers"
			],
			[
				"21",
				"Hot Rod Williams",
				7,
				211,
				111,
				82,
				89,
				"TcIU^n_h",
				"2K27 1989-90 Cleveland Cavaliers"
			],
			[
				"5o",
				"Jeff Hornacek",
				4,
				191,
				86,
				82,
				88,
				"uLikRKkr",
				"2K27 1997-98 Utah Jazz"
			],
			[
				"ywge",
				"Lonzo Ball",
				2,
				198,
				86,
				82,
				80,
				"hWpp]Oio",
				"2K27 All-Time New Orleans Pelicans"
			],
			[
				"2h",
				"Nick Van Exel",
				2,
				185,
				77,
				82,
				98,
				"oNpX@Eld",
				"2K27 1997-98 Los Angeles Lakers"
			],
			[
				"1noc",
				"Rudy LaRusso",
				7,
				203,
				100,
				82,
				93,
				"^`X[cocg",
				"2K27 1964-65 Los Angeles Lakers"
			],
			[
				"4buk",
				"Danny Green",
				0,
				198,
				98,
				81,
				81,
				"kW[ncNlo",
				"2K27 2013-14 San Antonio Spurs"
			],
			[
				"qi",
				"Kerry Kittles",
				0,
				196,
				95,
				81,
				76,
				"oV[hWBjm",
				"2K27 2001-02 New Jersey Nets"
			],
			[
				"88",
				"Rick Fox",
				1,
				201,
				104,
				81,
				88,
				"d_`gYMje",
				"2K27 1997-98 Los Angeles Lakers"
			],
			[
				"1njj",
				"Vinnie Johnson",
				4,
				188,
				91,
				81,
				86,
				"iSjgQJfl",
				"2K27 1988-89 Detroit Pistons"
			],
			[
				"qg",
				"Antoine Walker",
				5,
				203,
				102,
				80,
				91,
				"j^U_WWa`",
				"2K27 2005-06 Miami Heat"
			],
			[
				"1mtl",
				"Bill Bradley",
				1,
				196,
				93,
				80,
				89,
				"oYcdV;dj",
				"2K27 1971-72 New York Knicks"
			],
			[
				"1mq3",
				"Dick Barnett",
				0,
				193,
				86,
				80,
				81,
				"hc]_SQdd",
				"2K27 1964-65 Los Angeles Lakers"
			],
			[
				"k7",
				"Eric Snow",
				3,
				191,
				86,
				80,
				89,
				"`XknVEcg",
				"2K27 2000-01 Philadelphia 76ers"
			],
			[
				"1mrm",
				"Henry Bibby",
				2,
				185,
				84,
				80,
				87,
				"mQgbFCdh",
				"2K27 1976-77 Philadelphia 76ers"
			],
			[
				"24b",
				"JR Smith",
				0,
				198,
				100,
				80,
				87,
				"k^d_MDk_",
				"2K27 2007-08 Denver Nuggets"
			],
			[
				"33",
				"LaPhonso Ellis",
				11,
				203,
				109,
				80,
				96,
				"_cP[fagf",
				"2K27 1993-94 Denver Nuggets"
			],
			[
				"1bo",
				"Larry Hughes",
				4,
				196,
				83,
				80,
				72,
				"kWlnOLjk",
				"2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"6r",
				"Aaron McKie",
				4,
				196,
				95,
				79,
				84,
				"j^jdVKge",
				"2K27 2000-01 Philadelphia 76ers"
			],
			[
				"4v",
				"Alton Lister",
				8,
				213,
				109,
				79,
				92,
				"Lc?PmpMd",
				"2K27 1984-85 Milwaukee Bucks"
			],
			[
				"pq",
				"Alvin Robertson",
				2,
				191,
				84,
				79,
				89,
				"eYmoZ]lj",
				"2K27 1993-94 Denver Nuggets"
			],
			[
				"bq",
				"Avery Johnson",
				2,
				178,
				79,
				79,
				87,
				"`JreU;kk",
				"2K27 1997-98 San Antonio Spurs"
			],
			[
				"85",
				"Charles Smith",
				7,
				208,
				104,
				79,
				86,
				"fgZac_ce",
				"2K27 1994-95 New York Knicks"
			],
			[
				"1tp",
				"Chris Andersen",
				8,
				208,
				100,
				79,
				70,
				"N]Hbold[",
				"2K27 2012-13 Miami Heat"
			],
			[
				"a1",
				"Clifford Robinson",
				7,
				208,
				102,
				79,
				93,
				"cgN[ah_`",
				"2K27 1990-91 Portland Trail Blazers"
			],
			[
				"ai",
				"Craig Ehlo",
				0,
				198,
				82,
				79,
				85,
				"mSbhMOdk",
				"2K27 1989-90 Cleveland Cavaliers"
			],
			[
				"1mnl",
				"Danny Ainge",
				4,
				193,
				79,
				79,
				88,
				"rJhdHHYm",
				"2K27 1990-91 Portland Trail Blazers"
			],
			[
				"1nhh",
				"Darrall Imhoff",
				6,
				208,
				100,
				79,
				89,
				"NeCPkjcb",
				"2K27 1964-65 Los Angeles Lakers"
			],
			[
				"4bjo",
				"George Hill",
				3,
				191,
				85,
				79,
				87,
				"mWkfRGji",
				"2K27 2013-14 Indiana Pacers"
			],
			[
				"1o1o",
				"John Paxson",
				2,
				188,
				84,
				79,
				87,
				"nFmeJ:fl",
				"2K27 1990-91 Chicago Bulls"
			],
			[
				"7j",
				"Johnny Newman",
				1,
				201,
				90,
				79,
				87,
				"jb`VODa_",
				"2K27 1992-93 Charlotte Hornets"
			],
			[
				"1ofv",
				"Mychal Thompson",
				8,
				208,
				103,
				79,
				86,
				"Ye@VdnKb",
				"2K27 1986-87 Los Angeles Lakers"
			],
			[
				"1bj",
				"Raef LaFrentz",
				8,
				211,
				109,
				79,
				91,
				"maDQfYRd",
				"2K27 2002-03 Dallas Mavericks"
			],
			[
				"1cj",
				"Rafer Alston",
				2,
				188,
				88,
				79,
				86,
				"kSm[DBfb",
				"2K27 2007-08 Houston Rockets"
			],
			[
				"10",
				"Sarunas Marciulionis",
				4,
				196,
				91,
				79,
				90,
				"j`dgMIhi",
				"2K27 1990-91 Golden State Warriors"
			],
			[
				"1nbg",
				"Sidney Green",
				7,
				206,
				100,
				79,
				89,
				"Y_DT`n_a",
				"2K27 1985-86 Chicago Bulls"
			],
			[
				"18n",
				"Troy Hudson",
				2,
				185,
				77,
				79,
				87,
				"lThYJGk^",
				"2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"15m",
				"Antonio Daniels",
				4,
				193,
				88,
				79,
				85,
				"h[kgJTdi",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2006-07 Washington Wizards"
			],
			[
				"1pl",
				"Brendan Haywood",
				6,
				213,
				119,
				80,
				82,
				"H]@IqtX_",
				"HISTORICAL_ESTIMATE 2007-08; 2K27 2006-07 Washington Wizards"
			],
			[
				"4btu",
				"Darren Collison",
				3,
				183,
				79,
				80,
				92,
				"mOpeGGhe",
				"HISTORICAL_ESTIMATE 2014-15; 2K27 2013-14 Los Angeles Clippers"
			],
			[
				"1l0",
				"DeShawn Stevenson",
				0,
				196,
				101,
				78,
				82,
				"jTOjXUf_",
				"2K27 2010-11 Dallas Mavericks"
			],
			[
				"vi",
				"Ike Austin",
				7,
				208,
				116,
				80,
				82,
				"afM]nnXe",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 1996-97 Miami Heat"
			],
			[
				"q",
				"Luc Longley",
				8,
				218,
				120,
				78,
				76,
				"VcFPlmKg",
				"2K27 1997-98 Chicago Bulls"
			],
			[
				"5n",
				"Nate McMillan",
				2,
				196,
				88,
				80,
				82,
				"gQlu_Ukl",
				"HISTORICAL_ESTIMATE 1993-95; 2K27 1995-96 Seattle Supersonics"
			],
			[
				"1n0x",
				"Quintin Dailey",
				2,
				191,
				82,
				80,
				93,
				"hZm]QRhe",
				"HISTORICAL_ESTIMATE 1983-84; 2K27 1985-86 Chicago Bulls"
			],
			[
				"5j",
				"Reggie Williams",
				1,
				201,
				88,
				82,
				87,
				"lgciXPde",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1993-94 Denver Nuggets"
			],
			[
				"1s",
				"Sam Perkins",
				7,
				206,
				107,
				82,
				82,
				"peJYkdPm",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1995-96 Seattle Supersonics"
			],
			[
				"1y",
				"Steve Kerr",
				2,
				191,
				79,
				78,
				85,
				"qJg[@;`d",
				"2K27 1995-96 Chicago Bulls"
			],
			[
				"1nw2",
				"Steve Mix",
				11,
				201,
				98,
				82,
				88,
				"loJXWuWb",
				"HISTORICAL_ESTIMATE 1973-75; 2K27 1976-77 Philadelphia 76ers"
			],
			[
				"4btz",
				"Taj Gibson",
				11,
				206,
				102,
				81,
				93,
				"UkDVms]^",
				"HISTORICAL_ESTIMATE 2013-14; 2K27 2010-11 Chicago Bulls"
			],
			[
				"4b80",
				"Tiago Splitter",
				6,
				211,
				111,
				80,
				80,
				"VhBUgmYe",
				"HISTORICAL_ESTIMATE 2012-13; 2K27 2013-14 San Antonio Spurs"
			],
			[
				"4ce4",
				"Tristan Thompson",
				6,
				208,
				108,
				81,
				92,
				"OiGRc{e]",
				"HISTORICAL_ESTIMATE 2019-20; 2K27 2015-16 Cleveland Cavaliers"
			],
			[
				"15q",
				"Adonal Foyle",
				6,
				213,
				119,
				79,
				79,
				"EZ@Ywt^X",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 2006-07 Golden State Warriors"
			],
			[
				"165",
				"Bobby Jackson",
				3,
				185,
				84,
				81,
				82,
				"uUmV@Qeb",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 2001-02 Sacramento Kings"
			],
			[
				"jf",
				"Brent Barry",
				1,
				201,
				111,
				82,
				79,
				"t^dfKRch",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 2004-05 San Antonio Spurs"
			],
			[
				"4z",
				"Bryant Stith",
				0,
				196,
				94,
				78,
				70,
				"h[bjZKjk",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 1993-94 Denver Nuggets"
			],
			[
				"1njr",
				"Caldwell Jones",
				8,
				211,
				98,
				81,
				84,
				"[d?Ysq]`",
				"HISTORICAL_ESTIMATE 1980-82; 2K27 1976-77 Philadelphia 76ers"
			],
			[
				"4b83",
				"Carl Landry",
				12,
				206,
				112,
				81,
				77,
				"YyBTck`c",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2007-08 Houston Rockets"
			],
			[
				"qt",
				"Derek Fisher",
				2,
				185,
				91,
				79,
				90,
				"nJo_JLce",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2000-01 Los Angeles Lakers"
			],
			[
				"pn",
				"Donyell Marshall",
				11,
				206,
				99,
				82,
				84,
				"ngJTam_b",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"4c4e",
				"Ed Davis",
				8,
				206,
				109,
				77,
				81,
				"N`BRbsbX",
				"2K27 2012-13 Memphis Grizzlies"
			],
			[
				"1kp",
				"Etan Thomas",
				6,
				211,
				116,
				77,
				73,
				"N[APkoY[",
				"2K27 2006-07 Washington Wizards"
			],
			[
				"2l",
				"Hubert Davis",
				0,
				196,
				83,
				77,
				80,
				"qR_XI?`c",
				"2K27 1994-95 New York Knicks"
			],
			[
				"4ayi",
				"J.J. Barea",
				3,
				183,
				84,
				79,
				82,
				"sPsQ9Fdc",
				"HISTORICAL_ESTIMATE 2017-18; 2K27 2010-11 Dallas Mavericks"
			],
			[
				"4bjg",
				"JaVale McGee",
				6,
				213,
				122,
				79,
				58,
				"Ug9Pmo_[",
				"HISTORICAL_ESTIMATE 2018-19; 2K27 2016-17 Golden State Warriors"
			],
			[
				"1ze",
				"Kendrick Perkins",
				6,
				208,
				127,
				79,
				67,
				"McAasmVa",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"pu",
				"Kenny Gattison",
				7,
				203,
				116,
				78,
				81,
				"Xm=UbhV[",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1992-93 Charlotte Hornets"
			],
			[
				"1mnv",
				"Lucius Allen",
				2,
				188,
				79,
				81,
				93,
				"jXxdHOde",
				"HISTORICAL_ESTIMATE 1974-75; 2K27 1970-71 Milwaukee Bucks"
			],
			[
				"4bje",
				"Marreese Speights",
				7,
				208,
				116,
				77,
				79,
				"nZ@@QWS]",
				"2K27 2015-16 Golden State Warriors"
			],
			[
				"1yy",
				"Mickael Pietrus",
				1,
				198,
				98,
				79,
				81,
				"l_Wf^Zhg",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2006-07 Golden State Warriors"
			],
			[
				"1c9",
				"Nazr Mohammed",
				6,
				208,
				113,
				79,
				82,
				"MY7[wpYX",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2004-05 San Antonio Spurs"
			],
			[
				"1ur",
				"Nene",
				8,
				211,
				113,
				82,
				84,
				"QjISgvaY",
				"HISTORICAL_ESTIMATE 2008-11; 2K27 2007-08 Denver Nuggets"
			],
			[
				"4bus",
				"Patty Mills",
				3,
				183,
				82,
				78,
				71,
				"pOkRBDe^",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 2013-14 San Antonio Spurs"
			],
			[
				"1kv",
				"Quentin Richardson",
				0,
				198,
				101,
				80,
				90,
				"p^a^NUdf",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2004-05 Phoenix Suns"
			],
			[
				"14g",
				"Randy Wittman",
				0,
				198,
				95,
				77,
				89,
				"kSbcQ=ch",
				"2K27 1985-86 Atlanta Hawks"
			],
			[
				"31",
				"Robert Horry",
				5,
				208,
				104,
				80,
				95,
				"mg[_cZb]",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1993-94 Houston Rockets"
			],
			[
				"4awm",
				"Ronnie Brewer",
				1,
				201,
				100,
				79,
				85,
				"hYatVIaq",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2010-11 Chicago Bulls"
			],
			[
				"161",
				"Scot Pollard",
				8,
				211,
				125,
				77,
				80,
				"VXCScpR^",
				"2K27 2001-02 Sacramento Kings"
			],
			[
				"os",
				"Spud Webb",
				2,
				170,
				60,
				80,
				83,
				"e]wU9FgX",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1985-86 Atlanta Hawks"
			],
			[
				"1o72",
				"Tree Rollins",
				8,
				216,
				107,
				82,
				81,
				"IQ7S|yQa",
				"HISTORICAL_ESTIMATE 1982-84; 2K27 1985-86 Atlanta Hawks"
			],
			[
				"1zt",
				"Zaza Pachulia",
				6,
				211,
				122,
				79,
				80,
				"T_:ZkuW_",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2016-17 Golden State Warriors"
			],
			[
				"6c",
				"Adam Keefe",
				8,
				206,
				104,
				76,
				80,
				"V]Ta^fba",
				"2K27 1997-98 Utah Jazz"
			],
			[
				"16t",
				"Alvin Williams",
				3,
				196,
				84,
				79,
				86,
				"fZndTI`e",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 1999-00 Toronto Raptors"
			],
			[
				"24o",
				"Anderson Varejao",
				8,
				211,
				104,
				81,
				86,
				"XaGUgrXi",
				"HISTORICAL_ESTIMATE 2009-13; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"1br",
				"Bonzi Wells",
				1,
				196,
				95,
				82,
				72,
				"ic_nYYjc",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 1999-00 Portland Trail Blazers"
			],
			[
				"76",
				"Brian Grant",
				11,
				206,
				115,
				81,
				85,
				"VdBWjy[j",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 1999-00 Portland Trail Blazers"
			],
			[
				"pz",
				"Bryon Russell",
				1,
				203,
				104,
				80,
				88,
				"p`YmWJge",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1997-98 Utah Jazz"
			],
			[
				"a9",
				"Charlie Ward",
				3,
				188,
				86,
				78,
				79,
				"gLjpPMlg",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 1998-99 New York Knicks"
			],
			[
				"1npd",
				"Cliff Levingston",
				11,
				203,
				95,
				77,
				92,
				"XeBR]o]Z",
				"HISTORICAL_ESTIMATE 1984-85; 2K27 1985-86 Atlanta Hawks"
			],
			[
				"4b7f",
				"Corey Brewer",
				1,
				206,
				84,
				78,
				87,
				"da]jVHj^",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2010-11 Dallas Mavericks"
			],
			[
				"k2",
				"Corliss Williamson",
				5,
				201,
				111,
				80,
				86,
				"_p[ebZka",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 2003-04 Detroit Pistons"
			],
			[
				"4cet",
				"Cory Joseph",
				2,
				191,
				88,
				77,
				60,
				"kQmdSKda",
				"HISTORICAL_ESTIMATE 2016-17; 2K27 2013-14 San Antonio Spurs"
			],
			[
				"1vv",
				"Darius Songaila",
				11,
				206,
				112,
				76,
				81,
				"cbERUS`[",
				"2K27 2006-07 Washington Wizards"
			],
			[
				"1uo",
				"Drew Gooden",
				7,
				208,
				104,
				80,
				94,
				"jjDT_t[d",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"pm",
				"Elden Campbell",
				8,
				211,
				98,
				81,
				89,
				"Tg=KkvN[",
				"HISTORICAL_ESTIMATE 1995-97; 2K27 1997-98 Los Angeles Lakers"
			],
			[
				"4cpt",
				"Festus Ezeli",
				6,
				211,
				120,
				76,
				74,
				"H`IMbnRb",
				"2K27 2015-16 Golden State Warriors"
			],
			[
				"4ceh",
				"Iman Shumpert",
				0,
				196,
				100,
				79,
				84,
				"fWarZHne",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 2015-16 Cleveland Cavaliers"
			],
			[
				"6d",
				"James Edwards",
				8,
				213,
				102,
				81,
				79,
				"Zf;MhuOc",
				"HISTORICAL_ESTIMATE 1978-79; 2K27 1988-89 Detroit Pistons"
			],
			[
				"1gr",
				"James Posey",
				5,
				203,
				98,
				80,
				81,
				"m`[maPhe",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2007-08 Boston Celtics"
			],
			[
				"4b7u",
				"Jared Dudley",
				12,
				201,
				108,
				79,
				85,
				"rfS^_`^j",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 2013-14 Los Angeles Clippers"
			],
			[
				"1nua",
				"Jim McMillian",
				1,
				196,
				98,
				82,
				81,
				"wbgWQUde",
				"HISTORICAL_ESTIMATE 1971-74; 2K27 1970-71 Los Angeles Lakers"
			],
			[
				"b6",
				"Jon Koncak",
				8,
				213,
				113,
				76,
				90,
				"VP8SjkLb",
				"2K27 1985-86 Atlanta Hawks"
			],
			[
				"ri",
				"Malik Rose",
				5,
				201,
				116,
				78,
				86,
				"]cZV]jga",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 1997-98 San Antonio Spurs"
			],
			[
				"1vs",
				"Matt Barnes",
				5,
				201,
				103,
				79,
				81,
				"g][edbl[",
				"HISTORICAL_ESTIMATE 2015-16; 2K27 2006-07 Golden State Warriors"
			],
			[
				"1qe",
				"Mehmet Okur",
				8,
				211,
				113,
				83,
				91,
				"nt_RYg`_",
				"HISTORICAL_ESTIMATE 2005-06; 2006-07; 2K27 2003-04 Detroit Pistons"
			],
			[
				"94",
				"Rick Mahorn",
				8,
				208,
				109,
				80,
				81,
				"MT=UwpQk",
				"HISTORICAL_ESTIMATE 1982-83; 2K27 1988-89 Detroit Pistons"
			],
			[
				"ou",
				"Ricky Pierce",
				1,
				193,
				93,
				85,
				89,
				"xuh^QPfa",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 1984-85 Milwaukee Bucks"
			],
			[
				"1ok2",
				"Scott Wedman",
				1,
				201,
				98,
				84,
				85,
				"x`SvbTbj",
				"HISTORICAL_ESTIMATE 1979-80; 2K27 1985-86 Boston Celtics"
			],
			[
				"7q",
				"Stacey Augmon",
				0,
				203,
				93,
				80,
				84,
				"bfZmZYef",
				"HISTORICAL_ESTIMATE 1993-94; 2K27 1999-00 Portland Trail Blazers"
			],
			[
				"4awl",
				"Thabo Sefolosha",
				9,
				201,
				101,
				79,
				83,
				"qWRqY[g^",
				"HISTORICAL_ESTIMATE 2012-13; 2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"6m",
				"Tyrone Hill",
				12,
				206,
				109,
				82,
				79,
				"ReUXdzYp",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 1990-91 Golden State Warriors"
			],
			[
				"4b7y",
				"Aaron Brooks",
				3,
				183,
				73,
				81,
				84,
				"tTpQBEga",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2007-08 Houston Rockets"
			],
			[
				"261u",
				"Andray Blatche",
				11,
				211,
				107,
				80,
				60,
				"]nVdejXa",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2006-07 Washington Wizards"
			],
			[
				"1fh",
				"Anthony Carter",
				3,
				185,
				86,
				77,
				74,
				"eOqlPOhh",
				"HISTORICAL_ESTIMATE 2007-08; 2K27 2007-08 Denver Nuggets"
			],
			[
				"1mx6",
				"Bill Cartwright",
				8,
				216,
				111,
				84,
				84,
				"UlHOrpPk",
				"HISTORICAL_ESTIMATE 1979-80; 2K27 1988-89 Chicago Bulls"
			],
			[
				"cg",
				"Bo Outlaw",
				11,
				203,
				95,
				80,
				81,
				"ZcLang]g",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 2002-03 Phoenix Suns"
			],
			[
				"60",
				"Brian Shaw",
				2,
				198,
				86,
				80,
				88,
				"dWv_ORag",
				"HISTORICAL_ESTIMATE 1990-91; 2K27 1994-95 Orlando Magic"
			],
			[
				"4b9o",
				"C.J. Watson",
				3,
				188,
				79,
				77,
				89,
				"dHhnOMhh",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2010-11 Chicago Bulls"
			],
			[
				"u8",
				"Chucky Atkins",
				2,
				180,
				73,
				79,
				85,
				"sSoPBBfd",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2005-06 Memphis Grizzlies"
			],
			[
				"1nfu",
				"Craig Hodges",
				2,
				188,
				86,
				78,
				85,
				"oJkWBB_a",
				"HISTORICAL_ESTIMATE 1984-85; 2K27 1988-89 Chicago Bulls"
			],
			[
				"4bjp",
				"Darrell Arthur",
				11,
				206,
				107,
				76,
				61,
				"bcK`fYd[",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"1gw",
				"Devean George",
				9,
				203,
				100,
				75,
				85,
				"cWKXOVgT",
				"2K27 2003-04 Los Angeles Lakers"
			],
			[
				"1l7",
				"Eduardo Najera",
				11,
				203,
				109,
				75,
				76,
				"kVVTJXY`",
				"2K27 2002-03 Dallas Mavericks"
			],
			[
				"pb",
				"Ervin Johnson",
				8,
				211,
				111,
				80,
				83,
				"JP:KvxYb",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 1995-96 Seattle Supersonics"
			],
			[
				"4c43",
				"Evan Turner",
				13,
				201,
				93,
				79,
				96,
				"j`o^OZfd",
				"HISTORICAL_ESTIMATE 2013-14; 2014-16; 2K27 2013-14 Indiana Pacers"
			],
			[
				"1nf8",
				"Fred Hetzel",
				11,
				203,
				100,
				80,
				85,
				"mjQ`ea]f",
				"HISTORICAL_ESTIMATE 1967-68; 2K27 1970-71 Los Angeles Lakers"
			],
			[
				"1mpp",
				"Gene Banks",
				9,
				201,
				98,
				80,
				95,
				"_pd_Xlig",
				"HISTORICAL_ESTIMATE 1982-83; 2K27 1985-86 Chicago Bulls"
			],
			[
				"6w",
				"George Lynch",
				5,
				203,
				107,
				78,
				80,
				"^YPcZng^",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 2000-01 Philadelphia 76ers"
			],
			[
				"4b87",
				"Glen Davis",
				7,
				206,
				131,
				78,
				76,
				"]gF[dcX]",
				"HISTORICAL_ESTIMATE 2010-13; 2K27 2007-08 Boston Celtics"
			],
			[
				"l",
				"Greg Anthony",
				2,
				183,
				80,
				80,
				88,
				"iPvbG@eb",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1994-95 New York Knicks"
			],
			[
				"yw1c",
				"Guerschon Yabusele",
				8,
				201,
				120,
				79,
				74,
				"lkcQVkdY",
				"HISTORICAL_ESTIMATE 2024-25; 2K27 Free Agency"
			],
			[
				"cq",
				"Howard Eisley",
				2,
				188,
				80,
				77,
				89,
				"nMpQBFb]",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1997-98 Utah Jazz"
			],
			[
				"af",
				"Isaiah Rider",
				10,
				196,
				98,
				83,
				89,
				"tra]KOf_",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 2000-01 Los Angeles Lakers"
			],
			[
				"yyk5",
				"Jaden Ivey",
				4,
				193,
				88,
				81,
				77,
				"oir_XPm`",
				"HISTORICAL_ESTIMATE 2022-23; 2K27 Free Agency"
			],
			[
				"1oaq",
				"Jerry Sichting",
				2,
				185,
				76,
				79,
				85,
				"kNrgD?eo",
				"HISTORICAL_ESTIMATE 1983-84; 2K27 1985-86 Boston Celtics"
			],
			[
				"c4",
				"Juwan Howard",
				7,
				206,
				101,
				85,
				68,
				"g{^S_pYf",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 2009-10 Portland Trail Blazers"
			],
			[
				"1n60",
				"Keith Erickson",
				1,
				183,
				88,
				79,
				92,
				"neeZO^gc",
				"HISTORICAL_ESTIMATE 1973-74; 2K27 1970-71 Los Angeles Lakers"
			],
			[
				"1o41",
				"Kurt Rambis",
				7,
				203,
				97,
				79,
				81,
				"XbF^kvTj",
				"HISTORICAL_ESTIMATE 1988-89; 2K27 1986-87 Los Angeles Lakers"
			],
			[
				"jj",
				"Kurt Thomas",
				7,
				206,
				104,
				79,
				72,
				"VjIVeyWg",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 1998-99 New York Knicks"
			],
			[
				"4c55",
				"Landry Fields",
				9,
				201,
				98,
				77,
				94,
				"kXShNNih",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2011-12 New York Knicks"
			],
			[
				"144",
				"Lawrence Funderburke",
				12,
				206,
				104,
				75,
				75,
				"O`HM]fa]",
				"2K27 2001-02 Sacramento Kings"
			],
			[
				"4axo",
				"Leon Powe",
				8,
				203,
				109,
				76,
				80,
				"O]=Lbm_]",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2007-08 Boston Celtics"
			],
			[
				"qh",
				"Lorenzen Wright",
				6,
				211,
				116,
				79,
				84,
				"OiBNhqaT",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 2005-06 Memphis Grizzlies"
			],
			[
				"4bjw",
				"Mario Chalmers",
				3,
				188,
				86,
				79,
				91,
				"jOnsPIee",
				"HISTORICAL_ESTIMATE 2013-14; 2K27 2012-13 Miami Heat"
			],
			[
				"1h",
				"Mario Elie",
				0,
				196,
				95,
				79,
				84,
				"vTkYSJ[i",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 1993-94 Houston Rockets"
			],
			[
				"4d1d",
				"Matthew Dellavedova",
				2,
				193,
				91,
				77,
				83,
				"gNl`GDec",
				"HISTORICAL_ESTIMATE 2015-16; 2K27 2015-16 Cleveland Cavaliers"
			],
			[
				"1yz",
				"Nick Collison",
				12,
				208,
				116,
				79,
				79,
				"[nIOftYe",
				"HISTORICAL_ESTIMATE 2007-08; 2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"4c4r",
				"Quincy Pondexter",
				1,
				201,
				100,
				75,
				82,
				"h[Le]G]a",
				"2K27 2012-13 Memphis Grizzlies"
			],
			[
				"1bx",
				"Rasho Nesterovic",
				6,
				213,
				116,
				79,
				88,
				"QiGOof[[",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 2004-05 San Antonio Spurs"
			],
			[
				"1o5x",
				"Rick Roberson",
				8,
				206,
				105,
				79,
				93,
				"Kk@Q_|T_",
				"HISTORICAL_ESTIMATE 1973-74; 2K27 1970-71 Los Angeles Lakers"
			],
			[
				"3f",
				"Robert Pack",
				2,
				188,
				82,
				79,
				89,
				"__vYAHjX",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1993-94 Denver Nuggets"
			],
			[
				"1nff",
				"Rod Higgins",
				5,
				201,
				91,
				79,
				86,
				"nm[_SXaa",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1990-91 Golden State Warriors"
			],
			[
				"192",
				"Rodney McCray",
				5,
				201,
				100,
				82,
				89,
				"]c[kk^ag",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1992-93 Chicago Bulls"
			],
			[
				"4b7w",
				"Rudy Fernandez",
				0,
				198,
				84,
				78,
				88,
				"ocgVHLg]",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2009-10 Portland Trail Blazers"
			],
			[
				"4axp",
				"Ryan Hollins",
				6,
				213,
				111,
				75,
				74,
				"QcFLif`X",
				"2K27 2013-14 Los Angeles Clippers"
			],
			[
				"rs",
				"Shandon Anderson",
				1,
				198,
				94,
				79,
				83,
				"rb`]UVge",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1997-98 Utah Jazz"
			],
			[
				"l6",
				"Shawn Bradley",
				6,
				229,
				107,
				80,
				81,
				"Qe7PuoCd",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 2002-03 Dallas Mavericks"
			],
			[
				"4ax7",
				"Steve Novak",
				11,
				208,
				102,
				76,
				55,
				"~_QMNWcm",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 2011-12 New York Knicks"
			],
			[
				"1of4",
				"Terry Teagle",
				10,
				196,
				88,
				79,
				81,
				"naccIPgj",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 1990-91 Los Angeles Lakers"
			],
			[
				"4c5x",
				"Timofey Mozgov",
				6,
				216,
				113,
				79,
				78,
				"Vf?[mkZY",
				"HISTORICAL_ESTIMATE 2014-15; 2K27 2015-16 Cleveland Cavaliers"
			],
			[
				"63",
				"Vinny Del Negro",
				4,
				193,
				91,
				80,
				82,
				"qQmdOFbk",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1997-98 San Antonio Spurs"
			],
			[
				"1mrc",
				"Winston Bennett",
				5,
				201,
				95,
				75,
				83,
				"SUUfNZha",
				"2K27 1989-90 Cleveland Cavaliers"
			],
			[
				"1mn5",
				"Alaa Abdelnaby",
				12,
				208,
				107,
				75,
				87,
				"U_NU]la^",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 1990-91 Portland Trail Blazers"
			],
			[
				"16l",
				"Anthony Johnson",
				2,
				191,
				88,
				77,
				80,
				"eUq^KDfd",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2001-02 New Jersey Nets"
			],
			[
				"1zb",
				"Brian Cook",
				7,
				206,
				113,
				75,
				63,
				"pYJW[jN^",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2003-04 Los Angeles Lakers"
			],
			[
				"1qb",
				"Brian Scalabrine",
				11,
				206,
				109,
				74,
				75,
				"oNKEHQO[",
				"2K27 2007-08 Boston Celtics"
			],
			[
				"yy5c",
				"Cam Thomas",
				4,
				191,
				95,
				82,
				77,
				"wjfNEFeY",
				"HISTORICAL_ESTIMATE 2023-24 / 2024-25; 2K27 Free Agency"
			],
			[
				"yura",
				"Cameron Payne",
				3,
				191,
				83,
				78,
				73,
				"kSqYFJa]",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 Free Agency"
			],
			[
				"yxun",
				"Cole Anthony",
				2,
				188,
				84,
				79,
				87,
				"ghuXN[lZ",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 Free Agency"
			],
			[
				"1e0",
				"Damon Jones",
				2,
				191,
				84,
				74,
				85,
				"pQZXHCc^",
				"2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"4axh",
				"Daniel Gibson",
				2,
				188,
				86,
				78,
				71,
				"ra^`OFjZ",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"1n23",
				"Darryl Dawkins",
				6,
				211,
				114,
				82,
				87,
				"KoCKircN",
				"HISTORICAL_ESTIMATE 1983-84; 2K27 1976-77 Philadelphia 76ers"
			],
			[
				"3w",
				"Donald Royal",
				1,
				203,
				95,
				77,
				85,
				"X[]iT_ca",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 1994-95 Orlando Magic"
			],
			[
				"1lf",
				"Eddie House",
				2,
				185,
				79,
				77,
				75,
				"tSbZAGa^",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2007-08 Boston Celtics"
			],
			[
				"1oby",
				"Greg Smith",
				11,
				196,
				88,
				79,
				94,
				"QfdZancd",
				"HISTORICAL_ESTIMATE 1970-71; 2K27 1970-71 Milwaukee Bucks"
			],
			[
				"2610",
				"Hakim Warrick",
				7,
				206,
				99,
				78,
				84,
				"UnKQXgcY",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2005-06 Memphis Grizzlies"
			],
			[
				"200",
				"James Jones",
				1,
				203,
				98,
				77,
				75,
				"t][VYJX]",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2012-13 Miami Heat"
			],
			[
				"1uv",
				"Jared Jeffries",
				11,
				211,
				104,
				76,
				71,
				"ZWXcajc[",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2011-12 New York Knicks"
			],
			[
				"4b8y",
				"Joel Anthony",
				6,
				206,
				111,
				74,
				73,
				"Ic@MfVaU",
				"2K27 2012-13 Miami Heat"
			],
			[
				"12d",
				"John Long",
				0,
				196,
				88,
				81,
				83,
				"w_d`OEdj",
				"HISTORICAL_ESTIMATE 1981-82; 2K27 1988-89 Detroit Pistons"
			],
			[
				"1ntp",
				"Jon McGlocklin",
				0,
				196,
				93,
				82,
				92,
				"yXe^HMZj",
				"HISTORICAL_ESTIMATE 1968-69; 2K27 1970-71 Milwaukee Bucks"
			],
			[
				"4t",
				"Keith Askins",
				1,
				201,
				88,
				76,
				83,
				"j[[cXPc_",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1996-97 Miami Heat"
			],
			[
				"1zf",
				"Leandro Barbosa",
				2,
				191,
				80,
				82,
				90,
				"uVvSEIe`",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2004-05 Phoenix Suns"
			],
			[
				"1g",
				"Micheal Williams",
				3,
				188,
				79,
				82,
				82,
				"gWtuOLkl",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 1988-89 Detroit Pistons"
			],
			[
				"1n48",
				"Mike Dunleavy",
				2,
				191,
				82,
				77,
				82,
				"oLmdGBbi",
				"HISTORICAL_ESTIMATE 1980-81; 2K27 1984-85 Milwaukee Bucks"
			],
			[
				"1na2",
				"Mike Gminski",
				6,
				211,
				113,
				82,
				84,
				"^gKHoiVh",
				"HISTORICAL_ESTIMATE 1988-89; 2K27 1992-93 Charlotte Hornets"
			],
			[
				"1nhu",
				"Phil Jackson",
				7,
				203,
				100,
				78,
				87,
				"ccGWdnXc",
				"HISTORICAL_ESTIMATE 1974-75; 2K27 1971-72 New York Knicks"
			],
			[
				"kx",
				"Randy Brown",
				3,
				188,
				86,
				77,
				85,
				"aJmnFEcg",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 1995-96 Chicago Bulls"
			],
			[
				"pf",
				"Rodney Rogers",
				11,
				201,
				107,
				80,
				80,
				"stUZaX^X",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1993-94 Denver Nuggets"
			],
			[
				"1z6",
				"Sasha Pavlovic",
				0,
				203,
				100,
				76,
				83,
				"pTWULLa_",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"5h",
				"Scott Burrell",
				1,
				201,
				99,
				79,
				80,
				"vca]VU`b",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 1997-98 Chicago Bulls"
			],
			[
				"23x",
				"Shaun Livingston",
				2,
				201,
				87,
				74,
				79,
				"`ajbRFab",
				"2K27 2015-16 Golden State Warriors"
			],
			[
				"1kx",
				"Speedy Claxton",
				3,
				180,
				75,
				79,
				81,
				"]NthGKeh",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2000-01 Philadelphia 76ers"
			],
			[
				"9r",
				"Stacey King",
				6,
				211,
				104,
				75,
				91,
				"WeBSgdaW",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 1990-91 Chicago Bulls"
			],
			[
				"1pg",
				"Steven Hunter",
				8,
				213,
				100,
				77,
				84,
				"G_GOp]aU",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2007-08 Denver Nuggets"
			],
			[
				"rx",
				"Walt Williams",
				1,
				203,
				99,
				80,
				75,
				"q`ViZ[Yg",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 2002-03 Dallas Mavericks"
			],
			[
				"1nsc",
				"Wes Matthews",
				2,
				185,
				77,
				79,
				86,
				"bTsgQElo",
				"HISTORICAL_ESTIMATE 1985-86; 2K27 1986-87 Los Angeles Lakers"
			],
			[
				"24l",
				"Beno Udrih",
				3,
				191,
				93,
				77,
				79,
				"qWpXAGac",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2004-05 San Antonio Spurs"
			],
			[
				"1n1i",
				"Charlie Davis",
				5,
				201,
				98,
				73,
				86,
				"cWIVQWY]",
				"2K27 1984-85 Milwaukee Bucks"
			],
			[
				"4cqu",
				"Chris Copeland",
				5,
				206,
				108,
				73,
				71,
				"eQPOKJ[S",
				"2K27 2013-14 Indiana Pacers"
			],
			[
				"4b7t",
				"Daequan Cook",
				10,
				196,
				93,
				73,
				73,
				"mNaM?6j`",
				"2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"4bu7",
				"Dante Cunningham",
				7,
				203,
				104,
				74,
				83,
				"_VPheX^a",
				"HISTORICAL_ESTIMATE 2012-13; 2K27 2009-10 Portland Trail Blazers"
			],
			[
				"jd",
				"Fred Hoiberg",
				10,
				193,
				77,
				74,
				74,
				"vUXU=UWY",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"1l2",
				"Jake Tsakalidis",
				6,
				218,
				129,
				73,
				78,
				"W_JMZ[O]",
				"2K27 2002-03 Phoenix Suns"
			],
			[
				"1lb",
				"Jake Voskuhl",
				8,
				211,
				111,
				73,
				73,
				"PXNM`fVZ",
				"2K27 2002-03 Phoenix Suns"
			],
			[
				"1zi",
				"Jason Kapono",
				11,
				203,
				97,
				75,
				88,
				"~^^RMT_i",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2005-06 Miami Heat"
			],
			[
				"4buf",
				"Jodie Meeks",
				10,
				193,
				95,
				77,
				75,
				"m]Z^KHf`",
				"HISTORICAL_ESTIMATE 2013-14; 2K27 2018-19 Toronto Raptors"
			],
			[
				"4q",
				"Joe Kleine",
				8,
				211,
				116,
				75,
				79,
				"b`?K`kVZ",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1997-98 Chicago Bulls"
			],
			[
				"1n1q",
				"Johnny Davis",
				2,
				188,
				83,
				78,
				87,
				"gYpTF@cf",
				"HISTORICAL_ESTIMATE 1978-79; 2K27 1985-86 Atlanta Hawks"
			],
			[
				"z7nm",
				"Julian Reese",
				8,
				206,
				104,
				73,
				85,
				"NbMNWsgM",
				"2K27 New Orleans Pelicans"
			],
			[
				"1zu",
				"Keith Bogans",
				0,
				196,
				98,
				73,
				81,
				"bWeREFb]",
				"2K27 2010-11 Chicago Bulls"
			],
			[
				"2643",
				"Kelenna Azubuike",
				0,
				196,
				100,
				77,
				84,
				"iYg`NTfa",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2006-07 Golden State Warriors"
			],
			[
				"1nbr",
				"Kevin Grevey",
				1,
				196,
				95,
				78,
				78,
				"mcc]LKf_",
				"HISTORICAL_ESTIMATE 1980-81; 2K27 1984-85 Milwaukee Bucks"
			],
			[
				"2615",
				"Luther Head",
				2,
				191,
				84,
				75,
				92,
				"nVg[NBf]",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2007-08 Houston Rockets"
			],
			[
				"1l6",
				"Mark Madsen",
				7,
				206,
				109,
				73,
				75,
				"RYBQZ```",
				"2K27 2000-01 Los Angeles Lakers"
			],
			[
				"1zw",
				"Matt Bonner",
				7,
				208,
				107,
				75,
				78,
				"xUET]iV]",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2013-14 San Antonio Spurs"
			],
			[
				"1px",
				"Mike James",
				3,
				188,
				85,
				80,
				79,
				"pNvXAFfb",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2003-04 Detroit Pistons"
			],
			[
				"1n6",
				"Mike Penberthy",
				2,
				191,
				84,
				73,
				83,
				"kKfWCC``",
				"2K27 2000-01 Los Angeles Lakers"
			],
			[
				"4bk0",
				"Omer Asik",
				6,
				213,
				116,
				78,
				83,
				"Fa?LduTa",
				"HISTORICAL_ESTIMATE 2012-13; 2K27 2010-11 Chicago Bulls"
			],
			[
				"1mtz",
				"Randy Breuer",
				8,
				221,
				104,
				75,
				87,
				"TU=KjqD^",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1984-85 Milwaukee Bucks"
			],
			[
				"1oi9",
				"Sam Vincent",
				2,
				188,
				84,
				75,
				89,
				"fQnUBId^",
				"HISTORICAL_ESTIMATE 1987-88 CHI; 2K27 1988-89 Chicago Bulls"
			],
			[
				"7t",
				"Scott Williams",
				7,
				208,
				104,
				74,
				86,
				"QN?[qwT]",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1992-93 Chicago Bulls"
			],
			[
				"b3",
				"Sean Rooks",
				8,
				208,
				113,
				75,
				85,
				"Z`PJ^h`Z",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 1997-98 Los Angeles Lakers"
			],
			[
				"4d1g",
				"Solomon Hill",
				1,
				201,
				103,
				73,
				81,
				"YUOaSIiT",
				"2K27 2013-14 Indiana Pacers"
			],
			[
				"15t",
				"Tariq Abdul-Wahad",
				1,
				198,
				91,
				74,
				67,
				"aZbZPYca",
				"HISTORICAL_ESTIMATE 1999-00 ORL; 2K27 2002-03 Dallas Mavericks"
			],
			[
				"1v",
				"Tom Hammonds",
				7,
				206,
				102,
				74,
				87,
				"LoBW_kW[",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1993-94 Denver Nuggets"
			],
			[
				"1oh3",
				"Trent Tucker",
				0,
				196,
				88,
				76,
				81,
				"nXb_OI]`",
				"HISTORICAL_ESTIMATE 1986-87; 2K27 1992-93 Chicago Bulls"
			],
			[
				"yyoe",
				"Vince Williams Jr.",
				14,
				193,
				93,
				75,
				73,
				"`[kdXYfa",
				"HISTORICAL_ESTIMATE 2023-24; 2K27 Free Agency"
			],
			[
				"lp",
				"Will Perdue",
				8,
				213,
				109,
				75,
				84,
				"L[?JgnHa",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 1992-93 Chicago Bulls"
			],
			[
				"9b",
				"Willie Anderson",
				1,
				201,
				82,
				79,
				86,
				"gfo^YVda",
				"HISTORICAL_ESTIMATE 1988-89; 2K27 1996-97 Miami Heat"
			],
			[
				"bk",
				"Willie Burton",
				9,
				203,
				95,
				76,
				75,
				"ldZZKMaY",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 1997-98 San Antonio Spurs"
			],
			[
				"13l",
				"Aaron Williams",
				8,
				206,
				100,
				75,
				84,
				"UbIRkbUe",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 2001-02 New Jersey Nets"
			],
			[
				"17b",
				"Adrian Griffin",
				10,
				196,
				98,
				74,
				77,
				"gZXgH[[_",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 2002-03 Dallas Mavericks"
			],
			[
				"4cxi",
				"Aron Baynes",
				6,
				208,
				118,
				76,
				52,
				"^_GGamUV",
				"HISTORICAL_ESTIMATE 2019-20; 2K27 2013-14 San Antonio Spurs"
			],
			[
				"4bto",
				"Austin Daye",
				7,
				211,
				100,
				72,
				78,
				"gYMNQVZQ",
				"2K27 2013-14 San Antonio Spurs"
			],
			[
				"1po",
				"Brandon Armstrong",
				0,
				196,
				85,
				72,
				84,
				"dPYRKEZ^",
				"2K27 2001-02 New Jersey Nets"
			],
			[
				"1h8",
				"Calvin Booth",
				6,
				211,
				104,
				74,
				73,
				"UcILae`S",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 2006-07 Washington Wizards"
			],
			[
				"1p",
				"Carl Herrera",
				7,
				206,
				98,
				74,
				85,
				"WcPR^mYY",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 1993-94 Houston Rockets"
			],
			[
				"ywip",
				"Chris Boucher",
				8,
				206,
				91,
				77,
				46,
				"cd?GjwYR",
				"HISTORICAL_ESTIMATE 2020-21; 2K27 2018-19 Toronto Raptors"
			],
			[
				"9w",
				"Chris Morris",
				1,
				203,
				95,
				77,
				80,
				"faT_YP[`",
				"HISTORICAL_ESTIMATE 1989-90; 1990-93; 2K27 1997-98 Utah Jazz"
			],
			[
				"2644",
				"Chuck Hayes",
				7,
				198,
				109,
				76,
				88,
				"HTLWjtZ`",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2007-08 Houston Rockets"
			],
			[
				"1z7",
				"Dahntay Jones",
				1,
				198,
				102,
				74,
				73,
				"e_ZiKHeX",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2005-06 Memphis Grizzlies"
			],
			[
				"yvz5",
				"Damian Jones",
				6,
				211,
				111,
				74,
				78,
				"Zi@Ge]cS",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 2016-17 Golden State Warriors"
			],
			[
				"4ddh",
				"Dante Exum",
				0,
				196,
				97,
				75,
				56,
				"jWihMDea",
				"HISTORICAL_ESTIMATE 2023-24; 2K27 Free Agency"
			],
			[
				"so",
				"Darvin Ham",
				1,
				201,
				100,
				72,
				76,
				"XWLWSWeM",
				"2K27 2003-04 Detroit Pistons"
			],
			[
				"1mzp",
				"Dave Corzine",
				8,
				211,
				113,
				76,
				82,
				"]WFJdqEb",
				"HISTORICAL_ESTIMATE 1982-83; 2K27 1988-89 Chicago Bulls"
			],
			[
				"6s",
				"Dee Brown",
				2,
				185,
				73,
				78,
				80,
				"tde_HBj[",
				"HISTORICAL_ESTIMATE 1993-94; 1994-95; 2K27 1999-00 Toronto Raptors"
			],
			[
				"1nge",
				"Dennis Hopson",
				1,
				196,
				91,
				76,
				94,
				"fYcdWU^d",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 1990-91 Chicago Bulls"
			],
			[
				"1x0",
				"Devin Brown",
				10,
				196,
				100,
				74,
				81,
				"k]VWRSb^",
				"HISTORICAL_ESTIMATE 2009-10 NOH; 2K27 2004-05 San Antonio Spurs"
			],
			[
				"4c4q",
				"Dominique Jones",
				0,
				193,
				98,
				72,
				70,
				"cN^K?IeY",
				"2K27 2010-11 Dallas Mavericks"
			],
			[
				"4c5w",
				"Donald Sloan",
				0,
				191,
				93,
				72,
				73,
				"`WlPKDdV",
				"2K27 2013-14 Indiana Pacers"
			],
			[
				"4bjq",
				"Donte Greene",
				11,
				211,
				103,
				74,
				84,
				"oeQPeQU^",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"83",
				"Ed Pinckney",
				12,
				206,
				94,
				74,
				82,
				"R]TR_mdX",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1996-97 Miami Heat"
			],
			[
				"4bj5",
				"Eric Gordon",
				0,
				191,
				98,
				83,
				72,
				"serfQ@k`",
				"HISTORICAL_ESTIMATE 2010-11; 2016-17; 2K27 Free Agency"
			],
			[
				"4ddl",
				"Eric Moreland",
				7,
				208,
				108,
				72,
				67,
				"N^AJYoaN",
				"2K27 2018-19 Toronto Raptors"
			],
			[
				"2619",
				"Ian Mahinmi",
				6,
				211,
				119,
				77,
				54,
				"PeCTspW]",
				"HISTORICAL_ESTIMATE 2015-16; 2K27 2010-11 Dallas Mavericks"
			],
			[
				"1ic",
				"Ira Newble",
				1,
				201,
				100,
				74,
				64,
				"j[V]VVaZ",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 2006-07 Cleveland Cavaliers"
			],
			[
				"iv",
				"Jason Caffey",
				12,
				203,
				116,
				76,
				87,
				"ThIQYlWh",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 1995-96 Chicago Bulls"
			],
			[
				"4c5a",
				"Jerome Jordan",
				6,
				213,
				115,
				72,
				83,
				"^bJG[b^O",
				"2K27 2011-12 New York Knicks"
			],
			[
				"1km",
				"Joel Przybilla",
				6,
				216,
				111,
				77,
				81,
				"F]BSx{TZ",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2009-10 Portland Trail Blazers"
			],
			[
				"4u",
				"John Battle",
				0,
				188,
				79,
				75,
				80,
				"g]cTGAgX",
				"HISTORICAL_ESTIMATE 1990-91; 2K27 1985-86 Atlanta Hawks"
			],
			[
				"50",
				"John Crotty",
				2,
				191,
				79,
				72,
				82,
				"hFg]CA_a",
				"2K27 1996-97 Miami Heat"
			],
			[
				"pr",
				"John Salley",
				7,
				211,
				104,
				75,
				92,
				"OgBXkeYY",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1988-89 Detroit Pistons"
			],
			[
				"4cf4",
				"Jon Leuer",
				7,
				208,
				103,
				76,
				71,
				"kjLUYa_X",
				"HISTORICAL_ESTIMATE 2016-17; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"17f",
				"Kevin Ollie",
				2,
				188,
				88,
				72,
				72,
				"dIi`HEeb",
				"2K27 2000-01 Philadelphia 76ers"
			],
			[
				"1kn",
				"Keyon Dooling",
				2,
				191,
				89,
				75,
				73,
				"nRkWKF`a",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"1nr2",
				"Kyle Macy",
				2,
				191,
				79,
				76,
				88,
				"mLmaDC_d",
				"HISTORICAL_ESTIMATE 1981-82; 2K27 1985-86 Chicago Bulls"
			],
			[
				"4cfe",
				"Lavoy Allen",
				7,
				206,
				118,
				72,
				85,
				"Q_HOZa]S",
				"2K27 2013-14 Indiana Pacers"
			],
			[
				"1nih",
				"Les Jepsen",
				8,
				213,
				108,
				72,
				75,
				"F[8I[jUT",
				"2K27 1990-91 Golden State Warriors"
			],
			[
				"1qm",
				"Loren Woods",
				6,
				216,
				111,
				72,
				80,
				"V^BI]^QV",
				"2K27 2007-08 Houston Rockets"
			],
			[
				"1zj",
				"Luke Walton",
				12,
				203,
				107,
				76,
				70,
				"j_f[T[_c",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2003-04 Los Angeles Lakers"
			],
			[
				"1bh",
				"Michael Olowokandi",
				6,
				213,
				122,
				76,
				76,
				"Hl8LjfaP",
				"HISTORICAL_ESTIMATE 2001-02; 2002-03; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"ub",
				"Mike Smrek",
				6,
				213,
				113,
				72,
				82,
				"MbGOcgWV",
				"2K27 1985-86 Chicago Bulls"
			],
			[
				"ywhw",
				"Monte Morris",
				3,
				188,
				83,
				77,
				73,
				"kYtPFGfU",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 Free Agency"
			],
			[
				"1vy",
				"Rasual Butler",
				0,
				201,
				98,
				75,
				83,
				"mWU[TN^`",
				"HISTORICAL_ESTIMATE 2009-10; 2K27 2010-11 Chicago Bulls"
			],
			[
				"ak",
				"Tony Smith",
				10,
				191,
				84,
				74,
				80,
				"cMmcKEce",
				"HISTORICAL_ESTIMATE 1993-94; 2K27 1990-91 Los Angeles Lakers"
			],
			[
				"261j",
				"Travis Diener",
				2,
				185,
				79,
				72,
				63,
				"fMiUJ@_Z",
				"2K27 2009-10 Portland Trail Blazers"
			],
			[
				"1c3",
				"Tyronn Lue",
				2,
				183,
				79,
				75,
				60,
				"jQn^KAcc",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2000-01 Los Angeles Lakers"
			],
			[
				"261a",
				"Wayne Simien",
				7,
				206,
				116,
				72,
				89,
				"V^GXVUdW",
				"2K27 2005-06 Miami Heat"
			],
			[
				"3u",
				"Anthony Avent",
				7,
				208,
				104,
				74,
				90,
				"P_GUcwS[",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 1994-95 Orlando Magic"
			],
			[
				"5e",
				"Anthony Bowie",
				0,
				198,
				86,
				76,
				82,
				"oVaYTO^^",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1994-95 Orlando Magic"
			],
			[
				"262y",
				"Anthony Roberson",
				2,
				188,
				82,
				71,
				80,
				"eLbNBD`W",
				"2K27 2005-06 Memphis Grizzlies"
			],
			[
				"19b",
				"Billy Thompson",
				5,
				201,
				88,
				76,
				79,
				"VoRT^haR",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 1986-87 Los Angeles Lakers"
			],
			[
				"2d",
				"Brent Price",
				2,
				185,
				75,
				75,
				55,
				"jLn_HD^d",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 2001-02 Sacramento Kings"
			],
			[
				"1ll",
				"Brian Cardinal",
				7,
				208,
				104,
				75,
				69,
				"pcIWXdO^",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2005-06 Memphis Grizzlies"
			],
			[
				"1v6",
				"Casey Jacobsen",
				1,
				198,
				100,
				71,
				77,
				"_POZOAaV",
				"2K27 2002-03 Phoenix Suns"
			],
			[
				"4k",
				"Chris Childs",
				2,
				191,
				88,
				77,
				79,
				"lTqbHE]c",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1998-99 New York Knicks"
			],
			[
				"9z",
				"Chucky Brown",
				5,
				206,
				111,
				74,
				92,
				"c^NQej`_",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 1989-90 Cleveland Cavaliers"
			],
			[
				"ywxy",
				"Cody Martin",
				1,
				198,
				93,
				75,
				70,
				"edfbV[gX",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 Free Agency"
			],
			[
				"4c4c",
				"Cole Aldrich",
				6,
				211,
				115,
				74,
				50,
				"ITDZerW[",
				"HISTORICAL_ESTIMATE 2015-16; 2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"1vh",
				"Dan Gadzuric",
				6,
				211,
				109,
				75,
				66,
				"J^IZmm^S",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2011-12 New York Knicks"
			],
			[
				"4ddr",
				"Dario Saric",
				7,
				208,
				102,
				78,
				78,
				"gqha[lb^",
				"HISTORICAL_ESTIMATE 2017-18; 2K27 Free Agency"
			],
			[
				"1yp",
				"Darko Milicic",
				8,
				213,
				113,
				75,
				65,
				"HTCMpkQO",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 2003-04 Detroit Pistons"
			],
			[
				"la",
				"David Wingate",
				0,
				196,
				86,
				73,
				85,
				"aT`hSIdc",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1992-93 Charlotte Hornets"
			],
			[
				"1n0l",
				"Dick Cunningham",
				8,
				208,
				111,
				71,
				86,
				"GJBI`jVZ",
				"2K27 1970-71 Milwaukee Bucks"
			],
			[
				"z",
				"Eric Riley",
				6,
				213,
				111,
				71,
				80,
				"OY?GX_WV",
				"2K27 1993-94 Houston Rockets"
			],
			[
				"yxi6",
				"Garrison Mathews",
				0,
				198,
				98,
				74,
				79,
				"sW]PLB]^",
				"HISTORICAL_ESTIMATE 2021-22; 2K27 Free Agency"
			],
			[
				"1mx9",
				"Harvey Catchings",
				8,
				206,
				99,
				75,
				90,
				"ER8Qlq]P",
				"HISTORICAL_ESTIMATE 1980-81; 2K27 1976-77 Philadelphia 76ers"
			],
			[
				"1nd",
				"Ime Udoka",
				1,
				198,
				91,
				75,
				80,
				"j[TbWSZ^",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 2003-04 Los Angeles Lakers"
			],
			[
				"uy",
				"Jaren Jackson",
				0,
				193,
				86,
				74,
				81,
				"pVS^SE^Z",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 1997-98 San Antonio Spurs"
			],
			[
				"1yx",
				"Jarvis Hayes",
				5,
				201,
				100,
				74,
				68,
				"m`]]MM^Z",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2006-07 Washington Wizards"
			],
			[
				"1pj",
				"Jason Collins",
				6,
				213,
				116,
				74,
				79,
				"MS:`qaPg",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 2001-02 New Jersey Nets"
			],
			[
				"4bu5",
				"Jeff Ayres",
				6,
				206,
				109,
				71,
				80,
				"T`AIajYQ",
				"2K27 2009-10 Portland Trail Blazers"
			],
			[
				"1oh9",
				"Jeff Turner",
				5,
				206,
				104,
				74,
				77,
				"rYJ_QeZW",
				"HISTORICAL_ESTIMATE 1990-91; 2K27 1994-95 Orlando Magic"
			],
			[
				"yy4e",
				"Jeremiah Robinson-Earl",
				7,
				203,
				109,
				71,
				83,
				"beVHOe`R",
				"2K27 Free Agency"
			],
			[
				"1mv6",
				"Joe Bryant",
				5,
				206,
				84,
				75,
				89,
				"^nXVN`]X",
				"HISTORICAL_ESTIMATE 1980-81; 2K27 1976-77 Philadelphia 76ers"
			],
			[
				"1h0",
				"Jumaine Jones",
				9,
				203,
				99,
				75,
				77,
				"jaJ]UfaP",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2000-01 Philadelphia 76ers"
			],
			[
				"1n3r",
				"Larry Drew",
				2,
				185,
				77,
				80,
				84,
				"hSzfAB]h",
				"HISTORICAL_ESTIMATE 1982-83; 2K27 1990-91 Los Angeles Lakers"
			],
			[
				"1ar",
				"Larry Robinson",
				4,
				191,
				82,
				71,
				77,
				"`VcTMFf^",
				"2K27 1993-94 Houston Rockets"
			],
			[
				"2620",
				"Lawrence Roberts",
				7,
				206,
				109,
				71,
				81,
				"WcKSW`bV",
				"2K27 2005-06 Memphis Grizzlies"
			],
			[
				"4c4v",
				"Lazar Hayward",
				1,
				198,
				102,
				71,
				60,
				"^Q_[SFdX",
				"2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"ywgd",
				"Markelle Fultz",
				2,
				193,
				95,
				78,
				75,
				"`holOKhY",
				"HISTORICAL_ESTIMATE 2022-23; 2K27 Free Agency"
			],
			[
				"1kr",
				"Mateen Cleaves",
				3,
				188,
				93,
				71,
				88,
				"bMgTG?hY",
				"2K27 2001-02 Sacramento Kings"
			],
			[
				"1bs",
				"Michael Doleac",
				6,
				211,
				119,
				71,
				83,
				"WU?F^aQQ",
				"2K27 2005-06 Miami Heat"
			],
			[
				"1ng7",
				"Michael Holton",
				2,
				193,
				84,
				75,
				89,
				"UIjlOAfn",
				"HISTORICAL_ESTIMATE 1988-89; 2K27 1985-86 Chicago Bulls"
			],
			[
				"1h5",
				"Michael Ruffin",
				7,
				206,
				112,
				71,
				73,
				"@VJW`mgO",
				"2K27 2006-07 Washington Wizards"
			],
			[
				"17h",
				"Michael Stewart",
				8,
				208,
				104,
				75,
				87,
				"V_KTeqaQ",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 1999-00 Toronto Raptors"
			],
			[
				"yxvl",
				"Omer Yurtseven",
				6,
				211,
				125,
				71,
				76,
				"^bKJSh^P",
				"2K27 Free Agency"
			],
			[
				"1nj",
				"Pepe Sanchez",
				2,
				193,
				88,
				71,
				80,
				"ZNiUCCc[",
				"2K27 2000-01 Philadelphia 76ers"
			],
			[
				"18a",
				"Rick Brunson",
				2,
				193,
				86,
				74,
				74,
				"eMnYE=b`",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 1998-99 New York Knicks"
			],
			[
				"1hq",
				"Rodney Buford",
				1,
				196,
				86,
				71,
				76,
				"^PRVNOeV",
				"2K27 2000-01 Philadelphia 76ers"
			],
			[
				"1hk",
				"Todd MacCulloch",
				6,
				213,
				127,
				75,
				84,
				"OY8FkrFU",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 2001-02 New Jersey Nets"
			],
			[
				"1cy",
				"Tremaine Fowlkes",
				9,
				203,
				100,
				71,
				71,
				"_JP]FT]_",
				"2K27 2003-04 Detroit Pistons"
			],
			[
				"1q7",
				"Trenton Hassell",
				0,
				196,
				91,
				75,
				94,
				"acefTJZb",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"9v",
				"Vincent Askew",
				0,
				198,
				95,
				74,
				82,
				"kU__NL[]",
				"HISTORICAL_ESTIMATE 1993-94; 2K27 1995-96 Seattle Supersonics"
			],
			[
				"1nef",
				"Walt Hazzard",
				2,
				188,
				84,
				82,
				81,
				"hX{dLUlk",
				"HISTORICAL_ESTIMATE 1967-68; 2K27 1964-65 Los Angeles Lakers"
			],
			[
				"1mzd",
				"Wayne Cooper",
				8,
				208,
				100,
				77,
				83,
				"Wa=NepXY",
				"HISTORICAL_ESTIMATE 1984-85; 2K27 1990-91 Portland Trail Blazers"
			],
			[
				"1z4",
				"Zarko Cabarkapa",
				7,
				211,
				107,
				71,
				84,
				"`[RQUU]X",
				"2K27 2006-07 Golden State Warriors"
			],
			[
				"15",
				"Anthony Bonner",
				11,
				203,
				98,
				74,
				86,
				"QVG_ctY_",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 1994-95 New York Knicks"
			],
			[
				"4c",
				"Antoine Carr",
				7,
				206,
				102,
				78,
				75,
				"XfPRrSMc",
				"HISTORICAL_ESTIMATE 1990-91; 2K27 1997-98 Utah Jazz"
			],
			[
				"1yl",
				"Antoine Rigaudeau",
				0,
				201,
				95,
				70,
				80,
				"gURMFH_S",
				"2K27 2002-03 Dallas Mavericks"
			],
			[
				"24u",
				"Antonio Burks",
				3,
				185,
				91,
				70,
				58,
				"_KdSI@^V",
				"2K27 2005-06 Memphis Grizzlies"
			],
			[
				"4w",
				"Antonio Harvey",
				7,
				211,
				102,
				70,
				80,
				"GVBL^UbP",
				"2K27 1999-00 Portland Trail Blazers"
			],
			[
				"4axc",
				"Bobby Jones",
				1,
				201,
				98,
				70,
				61,
				"]XWRLIeV",
				"2K27 2007-08 Denver Nuggets"
			],
			[
				"1o9q",
				"Brad Sellers",
				5,
				213,
				95,
				74,
				93,
				"fjL[fSWV",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 1988-89 Chicago Bulls"
			],
			[
				"4bjb",
				"Brandon Rush",
				0,
				198,
				95,
				75,
				62,
				"hY]lcWj_",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 2015-16 Golden State Warriors"
			],
			[
				"1n5q",
				"Chris Engler",
				8,
				211,
				111,
				70,
				85,
				"R_NKR_YS",
				"2K27 1984-85 Milwaukee Bucks"
			],
			[
				"z6ro",
				"Colby Jones",
				4,
				198,
				88,
				70,
				83,
				"`XZ]QNeU",
				"2K27 Free Agency"
			],
			[
				"pg",
				"Corie Blount",
				7,
				206,
				109,
				70,
				72,
				"ON=MXiNU",
				"2K27 1997-98 Los Angeles Lakers"
			],
			[
				"z6rj",
				"Dariq Whitehead",
				0,
				198,
				100,
				70,
				79,
				"bZ]SHJgT",
				"2K27 Free Agency"
			],
			[
				"17t",
				"Darnell Mee",
				4,
				196,
				79,
				70,
				82,
				"cK`NEGZZ",
				"2K27 1993-94 Denver Nuggets"
			],
			[
				"6n",
				"Darrick Martin",
				2,
				180,
				77,
				74,
				75,
				"hKrUB9`^",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"279",
				"Earl Barron",
				6,
				213,
				111,
				70,
				74,
				"WU7JZfRT",
				"2K27 2005-06 Miami Heat"
			],
			[
				"1n2g",
				"Fennis Dembo",
				9,
				196,
				98,
				70,
				83,
				"WQYSPCcZ",
				"2K27 1988-89 Detroit Pistons"
			],
			[
				"4b84",
				"Gabe Pruitt",
				2,
				193,
				84,
				70,
				82,
				"cOeR@Fd_",
				"2K27 2007-08 Boston Celtics"
			],
			[
				"jy",
				"Gary Trent",
				8,
				203,
				113,
				77,
				74,
				"PfFPcjZ^",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"p3",
				"Geert Hammink",
				12,
				213,
				119,
				70,
				83,
				"KX=H]_OR",
				"2K27 1994-95 Orlando Magic"
			],
			[
				"1n6z",
				"Greg Fillmore",
				6,
				216,
				109,
				70,
				85,
				"DS7PdiXO",
				"2K27 1971-72 New York Knicks"
			],
			[
				"kb",
				"Greg Ostertag",
				8,
				218,
				127,
				76,
				84,
				"FI8EryMS",
				"HISTORICAL_ESTIMATE 1996-97; 1998-99; 2K27 1997-98 Utah Jazz"
			],
			[
				"p6",
				"Haywoode Workman",
				3,
				188,
				82,
				75,
				69,
				"^LphCHec",
				"HISTORICAL_ESTIMATE 1993-94; 2K27 1999-00 Toronto Raptors"
			],
			[
				"4dd9",
				"James Michael McAdoo",
				7,
				206,
				104,
				70,
				57,
				"WZDM`V`P",
				"2K27 2015-16 Golden State Warriors"
			],
			[
				"rm",
				"Jamie Feick",
				6,
				206,
				116,
				74,
				64,
				"VeGJ_r_O",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 2001-02 New Jersey Nets"
			],
			[
				"1w9",
				"Jannero Pargo",
				3,
				185,
				77,
				73,
				76,
				"nJi]EHe`",
				"HISTORICAL_ESTIMATE 2007-08; 2K27 2010-11 Chicago Bulls"
			],
			[
				"264h",
				"John Lucas III",
				3,
				180,
				75,
				73,
				80,
				"hKkY@=_Z",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 2010-11 Chicago Bulls"
			],
			[
				"yy50",
				"Johnny Juzang",
				0,
				196,
				103,
				74,
				84,
				"taWQKMcQ",
				"HISTORICAL_ESTIMATE 2024-25; 2K27 Free Agency"
			],
			[
				"d0",
				"Jon Barry",
				4,
				193,
				88,
				75,
				83,
				"wLkUAGZS",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 1997-98 Los Angeles Lakers"
			],
			[
				"22u",
				"Josh Powell",
				7,
				206,
				102,
				70,
				66,
				"Q[@IYeOT",
				"2K27 2006-07 Golden State Warriors"
			],
			[
				"42",
				"Jud Buechler",
				1,
				198,
				100,
				70,
				79,
				"gLSSKPX^",
				"2K27 1995-96 Chicago Bulls"
			],
			[
				"1v4",
				"Kareem Rush",
				4,
				198,
				98,
				73,
				87,
				"j^]QFGdR",
				"HISTORICAL_ESTIMATE 2005-06; 2K27 2003-04 Los Angeles Lakers"
			],
			[
				"16a",
				"Keith Booth",
				5,
				198,
				103,
				70,
				80,
				"ZZVPOVgR",
				"2K27 1997-98 Chicago Bulls"
			],
			[
				"1n6x",
				"Kenny Fields",
				9,
				196,
				100,
				73,
				81,
				"XQUXLeeR",
				"HISTORICAL_ESTIMATE 1986-87; 2K27 1984-85 Milwaukee Bucks"
			],
			[
				"1muh",
				"Kevin Brooks",
				8,
				198,
				95,
				70,
				85,
				"d`PGOS[R",
				"2K27 1993-94 Denver Nuggets"
			],
			[
				"225",
				"Linton Johnson",
				5,
				203,
				93,
				70,
				80,
				"[ZTXYVcS",
				"2K27 2004-05 San Antonio Spurs"
			],
			[
				"uu",
				"Mark Strickland",
				11,
				206,
				95,
				73,
				83,
				"RhDT^abU",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 1996-97 Miami Heat"
			],
			[
				"4ayv",
				"Mike Harris",
				11,
				198,
				110,
				70,
				80,
				"[[RSW[cX",
				"2K27 2007-08 Houston Rockets"
			],
			[
				"1tq",
				"Mike Wilks",
				2,
				178,
				84,
				70,
				71,
				"`ImQ?=fV",
				"2K27 2004-05 San Antonio Spurs"
			],
			[
				"16",
				"Monty Williams",
				5,
				203,
				102,
				74,
				88,
				"]oUZ]R]V",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 1997-98 San Antonio Spurs"
			],
			[
				"pw",
				"Oliver Miller",
				8,
				206,
				127,
				77,
				80,
				"O]AIomS]",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 2003-04 Minnesota Timberwolves"
			],
			[
				"yykr",
				"Orlando Robinson",
				6,
				208,
				107,
				70,
				82,
				"^]IGXe[P",
				"2K27 Free Agency"
			],
			[
				"4d0l",
				"Reggie Bullock Jr.",
				0,
				201,
				93,
				76,
				80,
				"uS_OKF^d",
				"HISTORICAL_ESTIMATE 2020-21; 2K27 2013-14 Los Angeles Clippers"
			],
			[
				"ru",
				"Reggie Geary",
				2,
				188,
				85,
				70,
				85,
				"eSaZJAc^",
				"2K27 1997-98 San Antonio Spurs"
			],
			[
				"4ceo",
				"Reggie Jackson",
				3,
				191,
				94,
				81,
				84,
				"s_y]KGmc",
				"HISTORICAL_ESTIMATE 2015-16; 2K27 2011-12 Oklahoma City Thunder"
			],
			[
				"1vf",
				"Roger Mason Jr.",
				10,
				196,
				93,
				76,
				70,
				"rTmP?9`d",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 2006-07 Washington Wizards"
			],
			[
				"18h",
				"Rusty LaRue",
				2,
				188,
				95,
				70,
				83,
				"cIaZBC^Z",
				"2K27 1997-98 Chicago Bulls"
			],
			[
				"4bkj",
				"Sasha Kaun",
				7,
				211,
				113,
				70,
				85,
				"Qa@L_jXT",
				"2K27 2015-16 Cleveland Cavaliers"
			],
			[
				"bm",
				"Scott Brooks",
				2,
				180,
				75,
				70,
				84,
				"iJ`X?A[Z",
				"2K27 1993-94 Houston Rockets"
			],
			[
				"k6",
				"Sherell Ford",
				7,
				201,
				95,
				70,
				85,
				"^ZOUSPaW",
				"2K27 1995-96 Seattle Supersonics"
			],
			[
				"1ma",
				"Slava Medvedenko",
				7,
				208,
				113,
				74,
				83,
				"UmKRYj_T",
				"HISTORICAL_ESTIMATE 2003-04; 2K27 2000-01 Los Angeles Lakers"
			],
			[
				"4cpo",
				"Tony Wroten",
				2,
				198,
				93,
				76,
				78,
				"f^p_LJf_",
				"HISTORICAL_ESTIMATE 2014-15; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"z6t7",
				"Tosan Evbuomwan",
				5,
				203,
				98,
				70,
				85,
				"`]ZMOVbR",
				"2K27 Free Agency"
			],
			[
				"1mqy",
				"William Bedford",
				6,
				213,
				102,
				70,
				82,
				"ZZ6Ca`TT",
				"2K27 1988-89 Detroit Pistons"
			],
			[
				"4cs2",
				"Willie Reed",
				6,
				211,
				111,
				74,
				84,
				"M_FTcwYQ",
				"HISTORICAL_ESTIMATE 2016-17; 2K27 2012-13 Memphis Grizzlies"
			],
			[
				"4ayd",
				"Yakhouba Diawara",
				0,
				201,
				102,
				70,
				87,
				"WGc[KKb[",
				"2K27 2007-08 Denver Nuggets"
			],
			[
				"q4",
				"Earl Cureton",
				8,
				205.7,
				95.254,
				75,
				85,
				"DhDJerWU",
				"HISTORICAL_ESTIMATE 1985-86; 2K27 selected roster: 1993-94"
			],
			[
				"lr",
				"Frank Brickowski",
				7,
				205.7,
				108.862,
				78,
				68,
				"faUQ^aLj",
				"HISTORICAL_ESTIMATE 1987-88; 2K27 selected roster: 1995-96"
			],
			[
				"p0",
				"Matt Fish",
				6,
				210.8,
				106.594,
				67,
				72,
				"FK8B[XSO",
				"2K27 selected roster: 1996-97"
			],
			[
				"ry",
				"Herb Williams",
				8,
				210.8,
				109.769,
				81,
				77,
				"I]GP|hHe",
				"HISTORICAL_ESTIMATE 1985-86; 2K27 selected roster: 1994-95"
			],
			[
				"2a",
				"Bill Wennington",
				8,
				213.4,
				111.13,
				73,
				80,
				"]SARbfHa",
				"HISTORICAL_ESTIMATE 1993-94; 2K27 selected roster: 1995-96"
			],
			[
				"5m",
				"Gary Grant",
				3,
				190.5,
				83.915,
				78,
				78,
				"aRm`APgY",
				"HISTORICAL_ESTIMATE 1989-90; 2K27 selected roster: 1996-97"
			],
			[
				"1c0",
				"Roshown McLeod",
				9,
				203.2,
				100.244,
				73,
				66,
				"dQSXOUkW",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 selected roster: 2000-01"
			],
			[
				"1i",
				"Dickey Simpkins",
				7,
				205.7,
				112.491,
				74,
				73,
				"TVEXdwNh",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 selected roster: 1995-96"
			],
			[
				"io",
				"Matt Bullard",
				7,
				208.3,
				103.419,
				73,
				81,
				"{RQTVMId",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 selected roster: 1993-94"
			],
			[
				"l5",
				"Matt Geiger",
				6,
				213.4,
				112.491,
				76,
				80,
				"Xc=M`pGZ",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 selected roster: 2000-01"
			],
			[
				"5l",
				"Chris Dudley",
				6,
				210.8,
				112.491,
				69,
				73,
				"ER9M]tFU",
				"2K27 selected roster: 1998-99"
			],
			[
				"1h7",
				"Evan Eschmeyer",
				6,
				210.8,
				115.666,
				71,
				65,
				"IP9G`kSP",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 selected roster: 2002-03"
			],
			[
				"8z",
				"Greg Foster",
				7,
				210.8,
				108.862,
				72,
				81,
				"XUEO]kIa",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 selected roster: 1997-98"
			],
			[
				"2n",
				"Mark Bryant",
				7,
				205.7,
				111.13,
				75,
				81,
				"Ml?VfkP`",
				"HISTORICAL_ESTIMATE 1996-97; 2K27 selected roster: 1990-91"
			],
			[
				"ct",
				"Popeye Jones",
				12,
				203.2,
				113.398,
				76,
				76,
				"]`JMUxX_",
				"HISTORICAL_ESTIMATE 1995-96; 2K27 selected roster: 2002-03"
			],
			[
				"1zd",
				"Ndudi Ebi",
				0,
				205.7,
				104.78,
				69,
				81,
				"ZWSUTSbZ",
				"2K27 selected roster: 2003-04"
			],
			[
				"l7",
				"Tony Massenburg",
				7,
				205.7,
				99.79,
				76,
				69,
				"Ih;TitVQ",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 selected roster: 2004-05"
			],
			[
				"167",
				"John Thomas",
				8,
				205.7,
				120.202,
				71,
				80,
				"JS@H[kTP",
				"HISTORICAL_ESTIMATE 1998-99; 2K27 selected roster: 1999-00"
			],
			[
				"qq",
				"Walter McCarty",
				7,
				208.3,
				104.326,
				74,
				83,
				"oa]d[Sd[",
				"HISTORICAL_ESTIMATE 1997-98; 2K27 selected roster: 2004-05"
			],
			[
				"1vt",
				"Jamal Sampson",
				7,
				210.8,
				106.594,
				71,
				49,
				"GU6RclQP",
				"HISTORICAL_ESTIMATE 2004-05; 2K27 selected roster: 2003-04"
			],
			[
				"15v",
				"Derek Anderson",
				4,
				195.6,
				87.997,
				79,
				79,
				"tSdgGQ^d",
				"HISTORICAL_ESTIMATE 2000-01; 2K27 selected roster: 2005-06"
			],
			[
				"169",
				"Jacque Vaughn",
				2,
				185.4,
				86.183,
				74,
				80,
				"hItPE@f[",
				"HISTORICAL_ESTIMATE 2001-02; 2K27 selected roster: 1997-98"
			],
			[
				"7v",
				"Lindsey Hunter",
				2,
				188,
				77.111,
				76,
				81,
				"kTo^HIkZ",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 selected roster: 2003-04"
			],
			[
				"4awh",
				"Patrick O'Bryant",
				6,
				213.4,
				112.945,
				69,
				82,
				"EWBVfSaU",
				"2K27 selected roster: 2006-07"
			],
			[
				"1i8",
				"Raja Bell",
				0,
				195.6,
				92.533,
				80,
				88,
				"qahnQNlY",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 selected roster: 2002-03"
			],
			[
				"24v",
				"Royal Ivey",
				4,
				190.5,
				90.718,
				72,
				72,
				"`GaiKHc^",
				"HISTORICAL_ESTIMATE 2007-08; 2K27 selected roster: 2011-12"
			],
			[
				"24c",
				"Dorell Wright",
				9,
				205.7,
				92.986,
				77,
				55,
				"l^XbS``Z",
				"HISTORICAL_ESTIMATE 2010-11; 2K27 selected roster: 2005-06"
			],
			[
				"4awx",
				"Shannon Brown",
				10,
				193,
				92.986,
				76,
				88,
				"qfVWNKeG",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 selected roster: 2006-07"
			],
			[
				"4dbr",
				"Jordan McRae",
				0,
				195.6,
				81.193,
				75,
				82,
				"obZOLMfJ",
				"HISTORICAL_ESTIMATE 2019-20; 2K27 selected roster: 2015-16"
			],
			[
				"yutv",
				"Malcolm Miller",
				1,
				200.7,
				92.079,
				69,
				50,
				"eZIPUH_U",
				"2K27 selected roster: 2018-19"
			],
			[
				"yyou",
				"Jules Bernard",
				10,
				198.1,
				95.254,
				69,
				84,
				"dTZNMR]V",
				"2K27 selected roster: Free Agency"
			],
			[
				"yxxo",
				"Kevon Harris",
				0,
				195.6,
				97.976,
				68,
				77,
				"aXWROPeN",
				"2K27 selected roster: Free Agency"
			],
			[
				"z6zh",
				"Malik Williams",
				8,
				210.8,
				113.398,
				68,
				77,
				"YZBH]kYL",
				"2K27 selected roster: Free Agency"
			],
			[
				"z70i",
				"Jackson Rowe",
				11,
				198.1,
				95.254,
				68,
				76,
				"_ZSMOUbQ",
				"2K27 selected roster: Free Agency"
			],
			[
				"z7va",
				"Andersson Garcia",
				11,
				200.7,
				99.79,
				69,
				84,
				"X^RYX_dN",
				"2K27 selected roster: Free Agency"
			],
			[
				"z6s8",
				"Bobi Klintman",
				11,
				205.7,
				102.058,
				69,
				74,
				"_Z[XSJcV",
				"2K27 selected roster: Free Agency"
			],
			[
				"yyn9",
				"Buddy Boeheim",
				0,
				195.6,
				92.986,
				68,
				78,
				"cUTNGIZS",
				"2K27 selected roster: Free Agency"
			],
			[
				"yxey",
				"DaQuan Jeffries",
				1,
				195.6,
				100.698,
				72,
				76,
				"ejTNQJfL",
				"HISTORICAL_ESTIMATE 2024-25; 2K27 selected roster: Free Agency"
			],
			[
				"z7c4",
				"Darius Brown II",
				2,
				188,
				95.254,
				68,
				78,
				"aOjPICaQ",
				"2K27 selected roster: Free Agency"
			],
			[
				"yy6q",
				"DeJon Jarreau",
				4,
				195.6,
				83.915,
				69,
				75,
				"WPa`KYdS",
				"2K27 selected roster: Free Agency"
			],
			[
				"z6tz",
				"Isaiah Stevens",
				2,
				180.3,
				83.915,
				68,
				82,
				"_JkKC=gQ",
				"2K27 selected roster: Free Agency"
			],
			[
				"yyu3",
				"Javonte Cooke",
				1,
				198.1,
				83.915,
				68,
				78,
				"_X]MHOaN",
				"2K27 selected roster: Free Agency"
			],
			[
				"z7pn",
				"Kadary Richmond",
				4,
				195.6,
				92.986,
				68,
				84,
				"ZQ_`KPiV",
				"2K27 selected roster: Free Agency"
			],
			[
				"z7ul",
				"Lawson Lovering",
				6,
				213.4,
				111.13,
				68,
				83,
				"E_JL]dUN",
				"2K27 selected roster: Free Agency"
			],
			[
				"yyrb",
				"Lucas Williamson",
				4,
				193,
				92.986,
				69,
				79,
				"`S[WIEaU",
				"2K27 selected roster: Free Agency"
			],
			[
				"yyof",
				"Luke Travers",
				5,
				198.1,
				93.894,
				69,
				84,
				"_PWMN:aQ",
				"2K27 selected roster: Free Agency"
			],
			[
				"z79c",
				"N'Faly Dante",
				8,
				210.8,
				104.326,
				68,
				73,
				"A];L__aL",
				"2K27 selected roster: Free Agency"
			],
			[
				"z796",
				"Payton Sandfort",
				1,
				200.7,
				97.522,
				68,
				84,
				"bSOLFD[M",
				"2K27 selected roster: Free Agency"
			],
			[
				"yvz6",
				"Skal Labissière",
				8,
				208.3,
				106.594,
				75,
				73,
				"idMQhkcQ",
				"HISTORICAL_ESTIMATE 2017-18; 2K27 selected roster: Free Agency"
			],
			[
				"yy7t",
				"Stanley Umude",
				1,
				198.1,
				95.254,
				69,
				78,
				"bRXUSR`W",
				"2K27 selected roster: Free Agency"
			],
			[
				"z76w",
				"Trentyn Flowers",
				1,
				205.7,
				83.915,
				69,
				80,
				"YXWRINfL",
				"2K27 selected roster: Free Agency"
			],
			[
				"z6w2",
				"Tyler Smith",
				8,
				205.7,
				101.605,
				69,
				83,
				"`aLGPefM",
				"2K27 selected roster: Free Agency"
			],
			[
				"260r",
				"Andrew Bynum",
				6,
				213.4,
				129.274,
				86,
				82,
				"Gu@XyzRT",
				"HISTORICAL_ESTIMATE 2011-12; 2K26 selected roster: season unspecified"
			],
			[
				"260w",
				"Antoine Wright",
				0,
				200.7,
				95.254,
				74,
				82,
				"lUT]PHd^",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"260x",
				"Joey Graham",
				1,
				200.7,
				102.058,
				75,
				90,
				"kdTYQPeX",
				"HISTORICAL_ESTIMATE 2008-09; 2K27 selected roster: season unspecified"
			],
			[
				"2612",
				"Nate Robinson",
				3,
				175.3,
				81.647,
				79,
				83,
				"a^q[L@m[",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"2614",
				"Francisco García",
				1,
				200.7,
				88.451,
				75,
				82,
				"oVQfZG__",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"2616",
				"Johan Petro",
				6,
				213.4,
				112.037,
				71,
				82,
				"YXAOedR_",
				"2K26 selected roster: season unspecified"
			],
			[
				"2617",
				"Jason Maxiell",
				12,
				200.7,
				117.934,
				76,
				83,
				"PdAZmd]S",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"261i",
				"Ronny Turiaf",
				7,
				208.3,
				112.945,
				74,
				83,
				"EZNasee[",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"261k",
				"Von Wafer",
				10,
				195.6,
				95.254,
				75,
				82,
				"mY^VHEcW",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"261v",
				"Ryan Gomes",
				5,
				200.7,
				111.13,
				75,
				82,
				"oaYWORaW",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"261y",
				"Orien Greene",
				4,
				193,
				94.347,
				66,
				82,
				"RVYaKD]E",
				"HISTORICAL_ESTIMATE 2005-06; 2K26 selected roster: season unspecified"
			],
			[
				"262h",
				"Fabricio Oberto",
				6,
				208.3,
				111.13,
				75,
				82,
				"LaDScbd[",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"263d",
				"Devin Green",
				0,
				200.7,
				95.254,
				68,
				82,
				"[PN_P5aV",
				"2K26 selected roster: season unspecified"
			],
			[
				"263i",
				"Jawad Williams",
				11,
				205.7,
				102.058,
				70,
				52,
				"cVNPN@aT",
				"2K27 selected roster: season unspecified"
			],
			[
				"sf",
				"Emanual Davis",
				4,
				193,
				88.451,
				71,
				49,
				"eL_PSQfU",
				"2K27 selected roster: season unspecified"
			],
			[
				"st",
				"Stojko Vranković",
				6,
				218.4,
				115.212,
				70,
				82,
				"Jb:H`bNU",
				"2K26 selected roster: season unspecified"
			],
			[
				"su",
				"Juaquin Hawkins",
				1,
				200.7,
				92.986,
				73,
				82,
				"`OYZFHc_",
				"2K26 selected roster: season unspecified"
			],
			[
				"tj",
				"Carl Thomas",
				10,
				193,
				84.822,
				71,
				82,
				"fMXRBC^Z",
				"2K26 selected roster: season unspecified"
			],
			[
				"to",
				"Greg Dreiling",
				6,
				215.9,
				120.202,
				70,
				82,
				"R_?HbUcQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"tt",
				"Reggie Slater",
				5,
				200.7,
				115.666,
				74,
				82,
				"VoQSYbe_",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"uq",
				"Donald Hodge",
				6,
				213.4,
				104.326,
				73,
				82,
				"V`=H^hRW",
				"2K26 selected roster: season unspecified"
			],
			[
				"v9",
				"Larry Stewart",
				11,
				203.2,
				99.79,
				78,
				83,
				"]jTW[]dd",
				"HISTORICAL_ESTIMATE 1991-92; 2K26 selected roster: season unspecified"
			],
			[
				"vc",
				"Stephen Howard",
				11,
				205.7,
				102.058,
				68,
				83,
				"R[KTTaaS",
				"2K26 selected roster: season unspecified"
			],
			[
				"38",
				"David Wood",
				7,
				205.7,
				102.965,
				72,
				86,
				"lcMIVSTP",
				"HISTORICAL_ESTIMATE 1994-95; 2K27 selected roster: season unspecified"
			],
			[
				"3k",
				"David Benoit",
				11,
				203.2,
				99.79,
				77,
				83,
				"kdTFYcbX",
				"HISTORICAL_ESTIMATE 1994-95; 2K26 selected roster: season unspecified"
			],
			[
				"12c",
				"Lloyd Daniels",
				0,
				200.7,
				92.986,
				74,
				87,
				"j]YXS`dT",
				"HISTORICAL_ESTIMATE 1992-93; 2K27 selected roster: season unspecified"
			],
			[
				"142",
				"Željko Rebrača",
				6,
				213.4,
				120.202,
				78,
				82,
				"]eKEf_V[",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"41",
				"Tracy Murray",
				9,
				200.7,
				103.419,
				77,
				82,
				"tj[OIQbN",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"14y",
				"Larry Krystkowiak",
				7,
				205.7,
				99.79,
				77,
				83,
				"WjGO`ogZ",
				"HISTORICAL_ESTIMATE 1988-89; 2K26 selected roster: season unspecified"
			],
			[
				"153",
				"Mike Brown",
				7,
				205.7,
				117.934,
				74,
				83,
				"S`JSdqYc",
				"HISTORICAL_ESTIMATE 1991-92; 2K26 selected roster: season unspecified"
			],
			[
				"f",
				"Eric Piatkowski",
				0,
				200.7,
				95.254,
				76,
				82,
				"sXWSGH_[",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"15p",
				"Tim Thomas",
				11,
				208.3,
				104.326,
				79,
				83,
				"ro[TSbed",
				"HISTORICAL_ESTIMATE 2003-04; 2K26 selected roster: season unspecified"
			],
			[
				"15w",
				"Maurice Taylor",
				11,
				205.7,
				117.934,
				77,
				83,
				"clRHRifN",
				"HISTORICAL_ESTIMATE 1999-00; 2K26 selected roster: season unspecified"
			],
			[
				"15y",
				"Brevin Knight",
				3,
				177.8,
				78.471,
				79,
				83,
				"_Pyk?E`_",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"163",
				"Anthony Parker",
				1,
				198.1,
				97.522,
				79,
				82,
				"zZZcROhj",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"16j",
				"Marc Jackson",
				6,
				208.3,
				122.47,
				75,
				82,
				"^e:Qcb_V",
				"HISTORICAL_ESTIMATE 2000-01; 2K26 selected roster: season unspecified"
			],
			[
				"16u",
				"Predrag Drobnjak",
				6,
				210.8,
				122.47,
				76,
				82,
				"jmJHWbU]",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"170",
				"Mark Blount",
				8,
				213.4,
				104.326,
				75,
				82,
				"Xb?GifbQ",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"yw1b",
				"Juancho Hernangómez",
				12,
				205.7,
				97.522,
				73,
				85,
				"bXOVT[`[",
				"2K27 selected roster: season unspecified"
			],
			[
				"yw2v",
				"Nicolás Laprovíttola",
				3,
				193,
				81.647,
				68,
				54,
				"dOdVKBeT",
				"2K27 selected roster: season unspecified"
			],
			[
				"ywk6",
				"Nigel Hayes-Davis",
				5,
				200.7,
				115.212,
				72,
				82,
				"a`WaWGgU",
				"2K26 selected roster: season unspecified"
			],
			[
				"yx0q",
				"Jack McVeigh",
				1,
				203.2,
				97.522,
				69,
				82,
				"c_MJNM_N",
				"2K25 selected roster: Houston Rockets"
			],
			[
				"yx4g",
				"Kaiser Gates",
				9,
				203.2,
				102.058,
				68,
				82,
				"cMTK=D[Q",
				"2K25 selected roster: season unspecified"
			],
			[
				"yxeu",
				"Robert Franks",
				7,
				200.7,
				102.058,
				67,
				83,
				"^UCCNX^C",
				"2K26 selected roster: season unspecified"
			],
			[
				"yxf8",
				"Justin Robinson",
				3,
				185.4,
				88.451,
				70,
				83,
				"cQ^R@?cW",
				"2K26 selected roster: season unspecified"
			],
			[
				"yxfh",
				"Cam Reddish",
				1,
				200.7,
				98.43,
				75,
				82,
				"Va_pYKiZ",
				"HISTORICAL_ESTIMATE 2020-21; 2K26 selected roster: season unspecified"
			],
			[
				"yxhw",
				"Marques Bolden",
				6,
				208.3,
				112.945,
				70,
				82,
				"Q^8I`baI",
				"2K26 selected roster: season unspecified"
			],
			[
				"yxvy",
				"Mason Jones",
				4,
				193,
				90.718,
				69,
				82,
				"gR[TIU]X",
				"2K25 selected roster: Sacramento Kings"
			],
			[
				"yxwz",
				"Jordan Ford",
				2,
				185.4,
				79.379,
				67,
				83,
				"dI_LADaR",
				"2K25 selected roster: season unspecified"
			],
			[
				"yxxp",
				"Zavier Simpson",
				3,
				182.9,
				86.183,
				67,
				83,
				"^UgTLGhR",
				"2K25 selected roster: season unspecified"
			],
			[
				"yxze",
				"Matt Ryan",
				1,
				198.1,
				97.522,
				70,
				82,
				"cTUNED]S",
				"2K26 selected roster: season unspecified"
			],
			[
				"yy4u",
				"Marcus Bagley",
				1,
				203.2,
				97.522,
				69,
				82,
				"VZWRT_kL",
				"2K25 selected roster: season unspecified"
			],
			[
				"yy5e",
				"Matthew Hurt",
				11,
				205.7,
				106.594,
				68,
				83,
				"d]MMHT^L",
				"2K25 selected roster: season unspecified"
			],
			[
				"yy5g",
				"RaiQuan Gray",
				12,
				200.7,
				122.016,
				69,
				83,
				"[]YRT[dN",
				"2K25 selected roster: season unspecified"
			],
			[
				"yy6m",
				"Javonte Smart",
				0,
				193,
				92.986,
				69,
				82,
				"`XbQNHgS",
				"2K25 selected roster: season unspecified"
			],
			[
				"yy6o",
				"Malcolm Cazalon",
				0,
				198.1,
				83.915,
				67,
				82,
				"[TU`RNcV",
				"2K25 selected roster: season unspecified"
			],
			[
				"yy6y",
				"D.J. Carton",
				3,
				188,
				90.718,
				68,
				83,
				"bSdREDiP",
				"2K25 selected roster: season unspecified"
			],
			[
				"yybs",
				"Malcolm Hill",
				1,
				198.1,
				99.79,
				69,
				82,
				"bQRIIQ]M",
				"2K25 selected roster: season unspecified"
			],
			[
				"yyfl",
				"Henri Drell",
				11,
				203.2,
				99.79,
				67,
				83,
				"[VQLGSXK",
				"2K25 selected roster: season unspecified"
			],
			[
				"yym7",
				"Izaiah Brockington",
				0,
				193,
				88.904,
				68,
				82,
				"_M_QMFaW",
				"2K25 selected roster: season unspecified"
			],
			[
				"yymd",
				"Terquavion Smith",
				2,
				193,
				72.575,
				68,
				83,
				"aRaTH=fW",
				"2K25 selected roster: season unspecified"
			],
			[
				"yyn1",
				"Jared Rhoden",
				0,
				195.6,
				95.254,
				73,
				82,
				"gUSTUUc[",
				"2K25 selected roster: Toronto Raptors"
			],
			[
				"yynd",
				"Isaiah Wong",
				4,
				190.5,
				83.915,
				70,
				82,
				"bOdTBIcV",
				"2K26 selected roster: season unspecified"
			],
			[
				"yyne",
				"Jacob Toppin",
				11,
				205.7,
				90.718,
				67,
				83,
				"X[RTXSdP",
				"2K25 selected roster: Atlanta Hawks"
			],
			[
				"yyo0",
				"Keion Brooks Jr.",
				1,
				200.7,
				95.254,
				72,
				82,
				"bZTMPUdS",
				"2K25 selected roster: New Orleans Pelicans"
			],
			[
				"yyo9",
				"Javon Freeman-Liberty",
				2,
				190.5,
				81.647,
				70,
				83,
				"`U`NIScQ",
				"2K25 selected roster: season unspecified"
			],
			[
				"yyop",
				"Jermaine Samuels",
				11,
				198.1,
				104.326,
				68,
				83,
				"W^POR[kK",
				"2K25 selected roster: season unspecified"
			],
			[
				"yypx",
				"Jaylen Sims",
				0,
				198.1,
				95.254,
				68,
				82,
				"bXTOEOaN",
				"2K25 selected roster: season unspecified"
			],
			[
				"yypz",
				"Justin Minaya",
				1,
				195.6,
				92.986,
				69,
				82,
				"[OWVYNcZ",
				"2K25 selected roster: Portland Trail Blazers"
			],
			[
				"yyq7",
				"Lester Quiñones",
				0,
				195.6,
				94.347,
				71,
				82,
				"fT`MDS_Y",
				"2K25 selected roster: New Orleans Pelicans"
			],
			[
				"yys0",
				"Dmytro Skapintsev",
				6,
				215.9,
				97.522,
				68,
				82,
				"UYIJ_fWO",
				"2K25 selected roster: season unspecified"
			],
			[
				"yysa",
				"Taze Moore",
				0,
				195.6,
				88.451,
				68,
				82,
				"XXXOMPiM",
				"2K26 selected roster: season unspecified"
			],
			[
				"z6rd",
				"Maxwell Lewis",
				1,
				200.7,
				88.451,
				71,
				82,
				"cQVSGRbV",
				"2K25 selected roster: Brooklyn Nets"
			],
			[
				"z6rq",
				"Emoni Bates",
				1,
				205.7,
				77.111,
				68,
				82,
				"bWUGBL[I",
				"2K25 selected roster: Cleveland Cavaliers"
			],
			[
				"z6rr",
				"Amari Bailey",
				4,
				190.5,
				83.915,
				68,
				82,
				"`VcPGDeP",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6rx",
				"Ricky Council IV",
				1,
				198.1,
				93.894,
				74,
				82,
				"aZXOOTfV",
				"2K25 selected roster: Philadelphia 76ers"
			],
			[
				"z6s5",
				"Keyontae Johnson",
				1,
				193,
				104.326,
				68,
				82,
				"[]SRO]iM",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6sm",
				"Adama Sanogo",
				8,
				205.7,
				111.13,
				68,
				82,
				"[[KHTdcM",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6t8",
				"Alex Fudge",
				5,
				203.2,
				90.718,
				67,
				82,
				"TTVJCEfL",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6td",
				"D'Moi Hodge",
				4,
				190.5,
				85.275,
				67,
				82,
				"^UYUIJcR",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6ti",
				"Jaylen Martin",
				0,
				198.1,
				97.976,
				69,
				82,
				"[VRSIUeP",
				"2K25 selected roster: Washington Wizards"
			],
			[
				"z6tq",
				"Markquis Nowell",
				3,
				170.2,
				72.575,
				67,
				83,
				"_JgYC8gQ",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6tx",
				"Mark Sears",
				3,
				182.9,
				83.915,
				68,
				83,
				"eMiP@;dS",
				"2K26 selected roster: season unspecified"
			],
			[
				"z6u0",
				"Hunter Tyson",
				5,
				203.2,
				97.522,
				70,
				82,
				"`ZVMRUbS",
				"2K25 selected roster: Denver Nuggets"
			],
			[
				"z6u1",
				"Anton Watson",
				11,
				203.2,
				102.058,
				68,
				83,
				"Z^PQPUaO",
				"2K25 selected roster: New York Knicks"
			],
			[
				"z6uv",
				"Andrew Funk",
				10,
				195.6,
				90.718,
				67,
				82,
				"bPZPJI[P",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6uz",
				"Timmy Allen",
				5,
				198.1,
				95.254,
				68,
				82,
				"]WRNMSaN",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6v5",
				"Liam Robbins",
				6,
				213.4,
				113.398,
				67,
				82,
				"]ZJFMZSH",
				"2K26 selected roster: season unspecified"
			],
			[
				"z6vp",
				"Nathan Mensah",
				6,
				205.7,
				104.326,
				67,
				82,
				"D]?TeZdG",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6x2",
				"Dexter Dennis",
				1,
				195.6,
				95.254,
				67,
				82,
				"ZUSSMUbO",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6x7",
				"Onuralp Bitim",
				1,
				198.1,
				97.522,
				70,
				82,
				"bVWJMIaT",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6xc",
				"Miles Norris",
				11,
				200.7,
				99.79,
				67,
				83,
				"aROIKK[L",
				"2K25 selected roster: Boston Celtics"
			],
			[
				"z6ya",
				"Mãozinha Pereira",
				12,
				203.2,
				80.286,
				68,
				83,
				"X_NNS[eJ",
				"2K25 selected roster: season unspecified"
			],
			[
				"z6zs",
				"Alex Reese",
				7,
				205.7,
				111.13,
				70,
				83,
				"b[EJP_]M",
				"2K25 selected roster: Philadelphia 76ers"
			],
			[
				"z76v",
				"Ulrich Chomche",
				8,
				210.8,
				106.594,
				68,
				82,
				"MVQL[_kL",
				"2K25 selected roster: Toronto Raptors"
			],
			[
				"z76y",
				"Hunter Sallis",
				0,
				193,
				83.915,
				68,
				82,
				"aWWUIIbP",
				"2K26 selected roster: season unspecified"
			],
			[
				"z79t",
				"Cui Yongxi",
				1,
				195.6,
				86.183,
				67,
				82,
				"_YVRKD`N",
				"2K26 selected roster: season unspecified"
			],
			[
				"z7a7",
				"Jesse Edwards",
				6,
				213.4,
				107.048,
				67,
				82,
				"GV;GW^VK",
				"2K25 selected roster: Minnesota Timberwolves"
			],
			[
				"z7bb",
				"Quincy Olivari",
				4,
				188,
				90.718,
				68,
				82,
				"bMZNGKeO",
				"2K26 selected roster: season unspecified"
			],
			[
				"z7d5",
				"Alex Ducas",
				1,
				200.7,
				99.79,
				67,
				82,
				"aOXOIEbT",
				"2K25 selected roster: Oklahoma City Thunder"
			],
			[
				"z7p7",
				"Miles Kelly",
				1,
				193,
				86.183,
				69,
				82,
				"_VUTJJbR",
				"2K26 selected roster: season unspecified"
			],
			[
				"1ab",
				"Steve Henson",
				3,
				180.3,
				81.647,
				71,
				83,
				"hClYBEf`",
				"HISTORICAL_ESTIMATE 1992-93; 2K26 selected roster: season unspecified"
			],
			[
				"1ao",
				"Brian Oliver",
				4,
				193,
				95.254,
				71,
				78,
				"cR`SNE`X",
				"2K27 selected roster: Philadelphia 76ers"
			],
			[
				"1bw",
				"Bryce Drew",
				3,
				188,
				83.915,
				68,
				83,
				"aMmL@HYN",
				"HISTORICAL_ESTIMATE 2000-01; 2K26 selected roster: season unspecified"
			],
			[
				"1bz",
				"Pat Garrity",
				11,
				205.7,
				107.955,
				74,
				83,
				"ol[TOSeV",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1c4",
				"Felipe López",
				2,
				195.6,
				88.451,
				74,
				83,
				"bZ`aJXgV",
				"HISTORICAL_ESTIMATE 1998-99; 2K26 selected roster: season unspecified"
			],
			[
				"1c7",
				"Vladimir Stepania",
				6,
				213.4,
				107.048,
				73,
				82,
				"Q[@IWs`O",
				"2K26 selected roster: season unspecified"
			],
			[
				"1ca",
				"Ansu Sesay",
				11,
				205.7,
				102.058,
				69,
				83,
				"^ZKUQSdN",
				"2K26 selected roster: season unspecified"
			],
			[
				"1ce",
				"Shammond Williams",
				3,
				185.4,
				91.172,
				75,
				83,
				"kMmTDDeY",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1cf",
				"Bruno Šundov",
				6,
				218.4,
				99.79,
				71,
				82,
				"XVDO[`JY",
				"2K26 selected roster: season unspecified"
			],
			[
				"1cl",
				"Cuttino Mobley",
				4,
				193,
				86.183,
				82,
				82,
				"u^ddGJdi",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1cn",
				"Jahidi White",
				8,
				205.7,
				131.542,
				76,
				82,
				"R`FMdf]Y",
				"HISTORICAL_ESTIMATE 2000-01; 2K26 selected roster: season unspecified"
			],
			[
				"1cx",
				"Greg Buckner",
				10,
				193,
				95.254,
				75,
				82,
				"kX]eORdW",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1cz",
				"Ryan Bowen",
				11,
				200.7,
				97.522,
				74,
				83,
				"c]^fUYc[",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1d2",
				"Maceo Baston",
				7,
				205.7,
				97.522,
				61,
				83,
				"SNA6E[ZA",
				"2K26 selected roster: season unspecified"
			],
			[
				"1fr",
				"Earl Boykins",
				3,
				165.1,
				60.328,
				77,
				83,
				"nPoO;@ba",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1ge",
				"Jonathan Bender",
				11,
				210.8,
				91.626,
				73,
				83,
				"j]WHTS_Q",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1gt",
				"Dion Glover",
				0,
				195.6,
				103.419,
				74,
				82,
				"cXa`MRg_",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1gu",
				"Jeff Foster",
				6,
				210.8,
				107.955,
				76,
				82,
				"MWDKXz^X",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1h1",
				"Scott Padgett",
				12,
				205.7,
				108.862,
				73,
				83,
				"eTPOJ[^X",
				"2K26 selected roster: season unspecified"
			],
			[
				"1hb",
				"Laron Profit",
				0,
				195.6,
				92.533,
				70,
				82,
				"^YYcTCfY",
				"2K26 selected roster: season unspecified"
			],
			[
				"1hd",
				"Gordan Giriček",
				0,
				198.1,
				95.254,
				75,
				82,
				"rZ^NENZ]",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1he",
				"Francisco Elson",
				6,
				213.4,
				106.594,
				74,
				82,
				"T^KT^hRf",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1hg",
				"Lee Nailon",
				11,
				205.7,
				109.316,
				75,
				83,
				"mocLE_`^",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1i0",
				"Eddie Robinson",
				11,
				203.2,
				95.254,
				72,
				83,
				"a_W`SNd]",
				"2K26 selected roster: season unspecified"
			],
			[
				"1ig",
				"Milt Palacio",
				3,
				190.5,
				88.451,
				73,
				83,
				"`Jm]MJ``",
				"HISTORICAL_ESTIMATE 2005-06; 2K26 selected roster: season unspecified"
			],
			[
				"5i",
				"Danny Ferry",
				12,
				208.3,
				106.594,
				79,
				83,
				"rs[VZ]Yc",
				"HISTORICAL_ESTIMATE 1995-96; 2K26 selected roster: season unspecified"
			],
			[
				"4adt",
				"Jamario Moon",
				11,
				203.2,
				92.986,
				76,
				83,
				"[c^P_`fO",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"4awb",
				"Adam Morrison",
				5,
				203.2,
				92.986,
				77,
				82,
				"jZTKWVZd",
				"2K26 selected roster: season unspecified"
			],
			[
				"4awd",
				"Shelden Williams",
				7,
				205.7,
				113.398,
				75,
				83,
				"[XCRfsS_",
				"HISTORICAL_ESTIMATE 2011-12; 2K26 selected roster: season unspecified"
			],
			[
				"4awo",
				"Rodney Carney",
				9,
				200.7,
				92.986,
				72,
				82,
				"`ZW`QMa^",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"4awp",
				"Shawne Williams",
				5,
				205.7,
				102.058,
				76,
				82,
				"u]TRWU^[",
				"HISTORICAL_ESTIMATE 2010-11; 2K26 selected roster: season unspecified"
			],
			[
				"4aws",
				"Renaldo Balkman",
				5,
				203.2,
				94.347,
				71,
				82,
				"[XGbebL_",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"4ax0",
				"Maurice Ager",
				0,
				195.6,
				91.626,
				71,
				82,
				"YMW_N?ib",
				"2K26 selected roster: season unspecified"
			],
			[
				"4ax8",
				"Solomon Jones",
				7,
				208.3,
				104.326,
				70,
				83,
				"LYIR[XVT",
				"HISTORICAL_ESTIMATE 2009-10; 2K26 selected roster: season unspecified"
			],
			[
				"4axb",
				"Craig Smith",
				12,
				200.7,
				123.377,
				76,
				83,
				"_jScW`ZX",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"4ay3",
				"Lou Amundson",
				8,
				205.7,
				102.058,
				73,
				82,
				"D]BVbndS",
				"HISTORICAL_ESTIMATE 2014-15; 2K26 selected roster: season unspecified"
			],
			[
				"4ay9",
				"Eugene Jeter",
				3,
				180.3,
				79.832,
				71,
				82,
				"hIjP;GhW",
				"2K27 selected roster: Sacramento Kings"
			],
			[
				"4b7l",
				"Julian Wright",
				11,
				203.2,
				102.058,
				72,
				83,
				"[fJOWSlJ",
				"2K26 selected roster: season unspecified"
			],
			[
				"4b7m",
				"Al Thornton",
				5,
				203.2,
				92.079,
				74,
				82,
				"bhXUTIhX",
				"2K26 selected roster: season unspecified"
			],
			[
				"4b81",
				"Alando Tucker",
				0,
				198.1,
				92.986,
				70,
				61,
				"`WWWRGc^",
				"2K27 selected roster: season unspecified"
			],
			[
				"4b8a",
				"Kyrylo Fesenko",
				6,
				215.9,
				127.006,
				70,
				82,
				"BZ=KciRS",
				"2K26 selected roster: season unspecified"
			],
			[
				"4b8j",
				"Dominic McGuire",
				0,
				205.7,
				106.594,
				73,
				80,
				"T]QgggeW",
				"2K27 selected roster: Charlotte Bobcats"
			],
			[
				"4b9y",
				"Mario West",
				10,
				195.6,
				90.718,
				70,
				82,
				"ER[SEXcW",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bj6",
				"Joe Alexander",
				0,
				203.2,
				104.326,
				74,
				82,
				"cYXPNKfX",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bjr",
				"D.J. White",
				7,
				205.7,
				113.398,
				72,
				55,
				"a_CGW_YU",
				"HISTORICAL_ESTIMATE 2011-12; 2K27 selected roster: season unspecified"
			],
			[
				"4bk4",
				"Chris Douglas-Roberts",
				0,
				200.7,
				95.254,
				74,
				82,
				"kX]YOAfW",
				"HISTORICAL_ESTIMATE 2009-10; 2K26 selected roster: season unspecified"
			],
			[
				"4bkg",
				"Darnell Jackson",
				12,
				205.7,
				114.759,
				69,
				83,
				"Sa;LU^UP",
				"HISTORICAL_ESTIMATE 2010-11; 2K26 selected roster: season unspecified"
			],
			[
				"4bks",
				"Bobby Brown",
				3,
				188,
				79.379,
				70,
				83,
				"dOdLH9`R",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bkw",
				"Hamed Haddadi",
				6,
				218.4,
				120.202,
				71,
				82,
				"N^BO`iPT",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bpy",
				"Gary Forbes",
				9,
				200.7,
				108.862,
				72,
				82,
				"aXWRPOeV",
				"2K26 selected roster: season unspecified"
			],
			[
				"4btx",
				"Byron Mullens",
				11,
				213.4,
				122.47,
				72,
				54,
				"ZYEPadZU",
				"2K27 selected roster: season unspecified"
			],
			[
				"4bu3",
				"Christian Eyenga",
				1,
				195.6,
				95.254,
				72,
				79,
				"aUYTKDfV",
				"2K27 selected roster: season unspecified"
			],
			[
				"4bu6",
				"Jermaine Taylor",
				10,
				193,
				95.254,
				69,
				82,
				"hRNK?CaO",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bu9",
				"DaJuan Summers",
				11,
				203.2,
				108.862,
				71,
				83,
				"_UNYL@hY",
				"2K26 selected roster: season unspecified"
			],
			[
				"4buc",
				"Jon Brockman",
				7,
				200.7,
				115.666,
				72,
				83,
				"OZHLVqhQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"4bup",
				"A.J. Price",
				3,
				188,
				82.1,
				74,
				83,
				"nNkM=DdV",
				"HISTORICAL_ESTIMATE 2012-13; 2K26 selected roster: season unspecified"
			],
			[
				"4buv",
				"Lester Hudson",
				2,
				190.5,
				86.183,
				71,
				83,
				"jTgOHHgP",
				"HISTORICAL_ESTIMATE 2009-10; 2K26 selected roster: season unspecified"
			],
			[
				"4c4d",
				"Xavier Henry",
				1,
				198.1,
				99.79,
				74,
				82,
				"lb`ZQ?jU",
				"HISTORICAL_ESTIMATE 2013-14; 2K26 selected roster: season unspecified"
			],
			[
				"4c4g",
				"Larry Sanders",
				8,
				210.8,
				106.594,
				79,
				82,
				"FeEVrudU",
				"HISTORICAL_ESTIMATE 2012-13; 2K26 selected roster: season unspecified"
			],
			[
				"4c4m",
				"Craig Brackins",
				7,
				208.3,
				104.326,
				70,
				46,
				"[_DKX[]U",
				"2K27 selected roster: Philadelphia 76ers"
			],
			[
				"4c50",
				"Armon Johnson",
				3,
				190.5,
				88.451,
				65,
				83,
				"aRZJH=aN",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c54",
				"Andy Rautins",
				0,
				193,
				86.183,
				70,
				46,
				"hNKLKK_V",
				"2K27 selected roster: season unspecified"
			],
			[
				"4c5f",
				"Gani Lawal",
				12,
				205.7,
				105.687,
				71,
				83,
				"MZHPU^YQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c5l",
				"Pape Sy",
				9,
				200.7,
				102.058,
				70,
				82,
				"dSWXOB^Z",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c5m",
				"Willie Warren",
				2,
				193,
				92.079,
				68,
				83,
				"XVaLA=iF",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c5o",
				"Hamady N'Diaye",
				6,
				213.4,
				106.594,
				70,
				53,
				"B]ANfaYQ",
				"2K27 selected roster: Washington Wizards"
			],
			[
				"4c5q",
				"Derrick Caracter",
				7,
				205.7,
				124.738,
				67,
				83,
				"LV8GS]TM",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c5u",
				"Ben Uzoh",
				3,
				190.5,
				92.986,
				70,
				83,
				"]MgQFN`]",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c63",
				"Sherron Collins",
				2,
				180.3,
				92.986,
				70,
				53,
				"`IeT@FeW",
				"2K27 selected roster: season unspecified"
			],
			[
				"4c64",
				"Samardo Samuels",
				6,
				205.7,
				117.934,
				72,
				82,
				"FZFN__dP",
				"2K26 selected roster: season unspecified"
			],
			[
				"4c67",
				"Jeff Adrien",
				7,
				200.7,
				110.223,
				74,
				83,
				"KYFZdrgZ",
				"HISTORICAL_ESTIMATE 2013-14; 2K26 selected roster: Golden State Warriors"
			],
			[
				"4cfa",
				"Andrew Goudelock",
				4,
				190.5,
				90.718,
				70,
				82,
				"fNWHA:^V",
				"2K26 selected roster: season unspecified"
			],
			[
				"4ckm",
				"Xavier Silas",
				0,
				195.6,
				89.811,
				67,
				62,
				"[VZPPDcM",
				"2K27 selected roster: season unspecified"
			],
			[
				"1kh",
				"Marcus Fizer",
				11,
				205.7,
				118.841,
				78,
				83,
				"ilKIYfZ`",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1kj",
				"DerMarr Johnson",
				1,
				205.7,
				91.172,
				74,
				82,
				"hUW_U[iV",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1kk",
				"Chris Mihm",
				8,
				213.4,
				120.202,
				78,
				82,
				"]iII_m[W",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"4dej",
				"Vasilije Micić",
				2,
				190.5,
				92.079,
				74,
				83,
				"bMqOAHbZ",
				"HISTORICAL_ESTIMATE 2023-24; 2K25 selected roster: Phoenix Suns"
			],
			[
				"1ko",
				"Jérôme Moïso",
				7,
				208.3,
				106.594,
				75,
				83,
				"O`OJ_h_S",
				"2K25 selected roster: season unspecified"
			],
			[
				"1kq",
				"Courtney Alexander",
				4,
				195.6,
				92.986,
				75,
				82,
				"iQmTCHc_",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1kz",
				"Donnell Harvey",
				11,
				203.2,
				99.79,
				72,
				83,
				"UbQ[VWfX",
				"2K26 selected roster: season unspecified"
			],
			[
				"1l1",
				"Dalibor Bagarić",
				8,
				215.9,
				115.666,
				70,
				67,
				"R^HJWaRV",
				"2K27 selected roster: season unspecified"
			],
			[
				"1l3",
				"Mamadou N'Diaye",
				6,
				213.4,
				115.666,
				71,
				82,
				"KT4CefYH",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1l4",
				"Primož Brezec",
				6,
				218.4,
				114.305,
				76,
				82,
				"]iFD`cP_",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1lg",
				"Lavor Postell",
				1,
				195.6,
				97.522,
				71,
				53,
				"aZVWMPbT",
				"2K27 selected roster: New York Knicks"
			],
			[
				"1lj",
				"Olumide Oyedeji",
				6,
				208.3,
				108.862,
				69,
				82,
				"PY=JZd]Y",
				"2K26 selected roster: season unspecified"
			],
			[
				"1mi",
				"Rubén Wolkowyski",
				7,
				208.3,
				122.47,
				72,
				82,
				"d[HFWMZR",
				"2K27 selected roster: season unspecified"
			],
			[
				"1n0",
				"Malik Allen",
				7,
				208.3,
				115.666,
				77,
				61,
				"ecQT[_]]",
				"HISTORICAL_ESTIMATE 2002-03; 2K27 selected roster: season unspecified"
			],
			[
				"1p2",
				"Kwame Brown",
				6,
				210.8,
				112.491,
				78,
				82,
				"RdEH`n[Z",
				"HISTORICAL_ESTIMATE 2003-04; 2K26 selected roster: season unspecified"
			],
			[
				"1p5",
				"Eddy Curry",
				8,
				213.4,
				129.274,
				80,
				82,
				"Rk;JcwSe",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1p9",
				"DeSagana Diop",
				6,
				213.4,
				136.078,
				74,
				82,
				"HRSZmj]Q",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1pa",
				"Rodney White",
				1,
				205.7,
				107.955,
				76,
				82,
				"i_][OOd]",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"1pd",
				"Vladimir Radmanović",
				11,
				208.3,
				106.141,
				75,
				83,
				"pePSSa[Y",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"65",
				"Clarence Weatherspoon",
				5,
				200.7,
				108.862,
				81,
				82,
				"he`U[rac",
				"HISTORICAL_ESTIMATE 1993-94; 2K26 selected roster: season unspecified"
			],
			[
				"1pf",
				"Troy Murphy",
				7,
				210.8,
				111.13,
				82,
				83,
				"xqWOSh__",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"1pi",
				"Michael Bradley",
				7,
				208.3,
				102.965,
				72,
				83,
				"XVVFJn`T",
				"2K26 selected roster: season unspecified"
			],
			[
				"1pm",
				"Joseph Forte",
				10,
				193,
				87.997,
				61,
				82,
				"AO^TGEaQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"1pn",
				"Jeryl Sasser",
				0,
				198.1,
				90.718,
				71,
				66,
				"aQWZPMb]",
				"2K27 selected roster: season unspecified"
			],
			[
				"1py",
				"Maurice Evans",
				0,
				195.6,
				99.79,
				75,
				82,
				"sRZ[SId`",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"1qa",
				"Terence Morris",
				5,
				205.7,
				100.244,
				72,
				82,
				"[^RPQPhS",
				"2K26 selected roster: season unspecified"
			],
			[
				"1qc",
				"Jeff Trepagnier",
				4,
				193,
				90.718,
				65,
				82,
				"II^[GQ`X",
				"2K26 selected roster: season unspecified"
			],
			[
				"1qi",
				"Bobby Simmons",
				9,
				200.7,
				106.594,
				79,
				82,
				"tYZoYH`k",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1qp",
				"Ruben Boumtje-Boumtje",
				6,
				213.4,
				111.13,
				61,
				82,
				"9L@7O[_B",
				"2K26 selected roster: season unspecified"
			],
			[
				"1qs",
				"Jarron Collins",
				6,
				210.8,
				114.305,
				72,
				82,
				"N]9FXg^K",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1qt",
				"Kenny Satterfield",
				3,
				188,
				79.832,
				68,
				83,
				"PFm[EDb`",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"1rq",
				"Charlie Bell",
				2,
				190.5,
				90.718,
				75,
				83,
				"lV`TECh]",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1tc",
				"Dean Oliver",
				3,
				180.3,
				81.647,
				71,
				83,
				"aNgWHE`^",
				"2K26 selected roster: season unspecified"
			],
			[
				"1us",
				"Chris Wilcox",
				8,
				208.3,
				106.594,
				77,
				82,
				"JtDJ[k_T",
				"HISTORICAL_ESTIMATE 2006-07; 2K26 selected roster: season unspecified"
			],
			[
				"1uw",
				"Melvin Ely",
				8,
				208.3,
				117.934,
				74,
				82,
				"LkIIZkUV",
				"HISTORICAL_ESTIMATE 2005-06; 2K26 selected roster: season unspecified"
			],
			[
				"1uy",
				"Fred Jones",
				10,
				193,
				98.883,
				76,
				82,
				"ffg^ILf^",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1uz",
				"Boštjan Nachbar",
				11,
				205.7,
				100.244,
				75,
				83,
				"paZWUX`X",
				"HISTORICAL_ESTIMATE 2007-08; 2K26 selected roster: season unspecified"
			],
			[
				"1v0",
				"Jiří Welsch",
				1,
				200.7,
				94.347,
				75,
				82,
				"pYeWKQdV",
				"HISTORICAL_ESTIMATE 2003-04; 2K26 selected roster: season unspecified"
			],
			[
				"1v3",
				"Ryan Humphrey",
				11,
				203.2,
				106.594,
				71,
				83,
				"XVURUZY]",
				"2K26 selected roster: season unspecified"
			],
			[
				"1v5",
				"Qyntel Woods",
				1,
				203.2,
				100.244,
				68,
				82,
				"_WPFGkf?",
				"HISTORICAL_ESTIMATE 2005-06; 2K26 selected roster: season unspecified"
			],
			[
				"1vb",
				"Chris Jefferies",
				1,
				203.2,
				102.058,
				71,
				86,
				"aQVXSS_W",
				"2K27 selected roster: season unspecified"
			],
			[
				"1vc",
				"Dan Dickau",
				3,
				182.9,
				86.183,
				74,
				83,
				"ZPqXFDfg",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"1vg",
				"Vincent Yarbrough",
				0,
				200.7,
				95.254,
				70,
				82,
				"^ZUOLLgQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"1vj",
				"David Andersen",
				7,
				210.8,
				112.491,
				73,
				83,
				"h^NGW_^V",
				"2K26 selected roster: season unspecified"
			],
			[
				"1vo",
				"Ronald Murray",
				4,
				193,
				86.183,
				77,
				82,
				"pkdXDLYS",
				"HISTORICAL_ESTIMATE 2008-09; 2K26 selected roster: season unspecified"
			],
			[
				"1vu",
				"Chris Owens",
				9,
				200.7,
				111.13,
				70,
				82,
				"[XUMOTaP",
				"2K26 selected roster: season unspecified"
			],
			[
				"1vz",
				"Tamar Slay",
				10,
				203.2,
				97.522,
				69,
				82,
				"_UVQIL[V",
				"2K26 selected roster: season unspecified"
			],
			[
				"1w4",
				"J.R. Bremer",
				3,
				188,
				83.915,
				73,
				83,
				"gKjO;EdW",
				"2K26 selected roster: season unspecified"
			],
			[
				"1w5",
				"Predrag Savović",
				0,
				198.1,
				102.058,
				70,
				82,
				"dTRRLA_W",
				"2K26 selected roster: season unspecified"
			],
			[
				"6u",
				"Greg Anderson",
				12,
				208.3,
				113.398,
				80,
				83,
				"VmOOdtd_",
				"HISTORICAL_ESTIMATE 1988-89; 2K26 selected roster: season unspecified"
			],
			[
				"1wl",
				"Pat Burke",
				8,
				210.8,
				113.398,
				71,
				82,
				"]]7FWa]Q",
				"2K26 selected roster: season unspecified"
			],
			[
				"1wn",
				"Mike Batiste",
				7,
				203.2,
				102.058,
				72,
				90,
				"baUQTYeU",
				"2K27 selected roster: season unspecified"
			],
			[
				"1x8",
				"Adam Harrington",
				10,
				195.6,
				90.718,
				70,
				82,
				"bL^OH@[[",
				"2K26 selected roster: season unspecified"
			],
			[
				"1xh",
				"Reggie Evans",
				12,
				203.2,
				111.13,
				75,
				83,
				"NdGV]xYT",
				"HISTORICAL_ESTIMATE 2012-13; 2K26 selected roster: season unspecified"
			],
			[
				"1z0",
				"Marcus Banks",
				3,
				188,
				90.718,
				76,
				83,
				"m[lYDEc^",
				"HISTORICAL_ESTIMATE 2005-06; 2K26 selected roster: season unspecified"
			],
			[
				"1zc",
				"Carlos Delfino",
				0,
				198.1,
				104.326,
				75,
				82,
				"m]]YNW][",
				"HISTORICAL_ESTIMATE 2010-11; 2K26 selected roster: season unspecified"
			],
			[
				"1zh",
				"Maciej Lampe",
				6,
				210.8,
				124.738,
				71,
				82,
				"R]ANYbUW",
				"2K26 selected roster: season unspecified"
			],
			[
				"20w",
				"Quinton Ross",
				1,
				198.1,
				88.451,
				73,
				82,
				"d_STIFbW",
				"HISTORICAL_ESTIMATE 2004-05; 2K26 selected roster: season unspecified"
			],
			[
				"7d",
				"Harvey Grant",
				12,
				203.2,
				102.058,
				80,
				83,
				"Ukc_`akc",
				"HISTORICAL_ESTIMATE 1990-91; 2K26 selected roster: season unspecified"
			],
			[
				"22f",
				"Matt Carroll",
				0,
				198.1,
				96.162,
				76,
				71,
				"sXZXMCVX",
				"HISTORICAL_ESTIMATE 2006-07; 2K27 selected roster: Charlotte Bobcats"
			],
			[
				"24e",
				"Pavel Podkolzin",
				6,
				226.1,
				117.934,
				69,
				82,
				"BRBPd`SP",
				"2K26 selected roster: season unspecified"
			],
			[
				"25g",
				"D.J. Mbenga",
				6,
				213.4,
				111.13,
				72,
				82,
				"HW=B]gYR",
				"2K26 selected roster: season unspecified"
			],
			[
				"7r",
				"Charles Jones",
				8,
				205.7,
				97.522,
				75,
				82,
				"CT6Oqdf[",
				"HISTORICAL_ESTIMATE 1989-90; 2K26 selected roster: Washington Bullets"
			],
			[
				"7z",
				"Eric Leckner",
				6,
				210.8,
				120.202,
				71,
				86,
				"RYIN[a[W",
				"2K27 selected roster: season unspecified"
			],
			[
				"81",
				"Ledell Eackles",
				10,
				195.6,
				99.79,
				79,
				82,
				"w_eWEN^b",
				"HISTORICAL_ESTIMATE 1989-90; 2K26 selected roster: season unspecified"
			],
			[
				"84",
				"Anthony Miller",
				7,
				205.7,
				102.058,
				70,
				79,
				"QeCIX^[M",
				"HISTORICAL_ESTIMATE 1999-00; 2K27 selected roster: season unspecified"
			],
			[
				"u",
				"Richard Dumas",
				5,
				200.7,
				90.718,
				77,
				82,
				"ZvLV[kWL",
				"HISTORICAL_ESTIMATE 1992-93; 2K26 selected roster: season unspecified"
			],
			[
				"90",
				"Anthony Peeler",
				4,
				193,
				94.347,
				76,
				82,
				"Y[mjRIej",
				"HISTORICAL_ESTIMATE 1996-97; 2K26 selected roster: season unspecified"
			],
			[
				"99",
				"Kevin Gamble",
				9,
				195.6,
				95.254,
				77,
				82,
				"bk_`VJhc",
				"HISTORICAL_ESTIMATE 1990-91; 2K26 selected roster: season unspecified"
			],
			[
				"9h",
				"Joe Wolf",
				6,
				210.8,
				117.934,
				75,
				82,
				"Qb@L`dcS",
				"2K26 selected roster: season unspecified"
			],
			[
				"9i",
				"Andy Toolson",
				1,
				198.1,
				95.254,
				72,
				82,
				"gLSJHK^Z",
				"2K26 selected roster: season unspecified"
			],
			[
				"ab",
				"Terry Mills",
				12,
				208.3,
				113.398,
				79,
				83,
				"fsKIbkgY",
				"HISTORICAL_ESTIMATE 1993-94; 2K26 selected roster: season unspecified"
			],
			[
				"ag",
				"Eric Montross",
				6,
				213.4,
				122.47,
				78,
				82,
				"RiCO`lOZ",
				"HISTORICAL_ESTIMATE 1994-95; 2K26 selected roster: season unspecified"
			],
			[
				"aq",
				"Elliot Perry",
				3,
				182.9,
				72.575,
				74,
				83,
				"[]neIBbc",
				"HISTORICAL_ESTIMATE 1994-95; 2K26 selected roster: season unspecified"
			],
			[
				"b4",
				"Derek Strong",
				11,
				203.2,
				99.79,
				76,
				83,
				"ZkNMUlbU",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"bl",
				"Sam Mitchell",
				9,
				198.1,
				97.522,
				76,
				82,
				"WdW]_bde",
				"HISTORICAL_ESTIMATE 1990-91; 2K26 selected roster: season unspecified"
			],
			[
				"bo",
				"Jayson Williams",
				8,
				205.7,
				108.862,
				81,
				82,
				"RmGB[}^W",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"c0",
				"Pete Chilcutt",
				12,
				208.3,
				104.326,
				73,
				83,
				"i^IERXUT",
				"2K26 selected roster: season unspecified"
			],
			[
				"cd",
				"Wesley Person",
				0,
				198.1,
				88.451,
				78,
				82,
				"qYcVOJ`e",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"d7",
				"Doug Smith",
				12,
				208.3,
				99.79,
				73,
				83,
				"UfGW_^c[",
				"HISTORICAL_ESTIMATE 1992-93; 2K26 selected roster: season unspecified"
			],
			[
				"1d",
				"Gheorghe Mureșan",
				6,
				231.1,
				137.438,
				82,
				82,
				"Rc8UvtMh",
				"HISTORICAL_ESTIMATE 1995-96; 2K26 selected roster: season unspecified"
			],
			[
				"1j",
				"Marty Conlon",
				8,
				208.3,
				101.605,
				75,
				82,
				"^s;HTj[R",
				"HISTORICAL_ESTIMATE 1994-95; 2K26 selected roster: season unspecified"
			],
			[
				"iw",
				"John Amaechi",
				8,
				208.3,
				122.47,
				74,
				82,
				"YoDJ]_[]",
				"HISTORICAL_ESTIMATE 1999-00; 2K26 selected roster: season unspecified"
			],
			[
				"j1",
				"Cherokee Parks",
				8,
				210.8,
				108.862,
				74,
				82,
				"XdK?`jYO",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"j4",
				"Michael Curry",
				1,
				195.6,
				95.254,
				74,
				82,
				"hV][GCce",
				"2K26 selected roster: season unspecified"
			],
			[
				"j6",
				"Don Reid",
				6,
				203.2,
				113.398,
				72,
				87,
				"QcQQYX_]",
				"2K27 selected roster: season unspecified"
			],
			[
				"j8",
				"Andrew DeClercq",
				6,
				208.3,
				104.326,
				74,
				82,
				"YZBKgk_^",
				"HISTORICAL_ESTIMATE 1998-99; 2K26 selected roster: season unspecified"
			],
			[
				"jc",
				"Travis Best",
				3,
				180.3,
				82.554,
				77,
				83,
				"mUo]EEef",
				"HISTORICAL_ESTIMATE 2000-01; 2K26 selected roster: season unspecified"
			],
			[
				"ki",
				"Bob Thornton",
				8,
				208.3,
				102.058,
				67,
				82,
				":TMKUacM",
				"HISTORICAL_ESTIMATE 1985-86; 2K26 selected roster: season unspecified"
			],
			[
				"24",
				"Cedric Ceballos",
				9,
				200.7,
				102.058,
				84,
				82,
				"ozP`Sdoc",
				"HISTORICAL_ESTIMATE 1994-95; 2K26 selected roster: season unspecified"
			],
			[
				"1mpt",
				"Steve Bardo",
				10,
				195.6,
				88.904,
				65,
				82,
				"WSYLDH]S",
				"2K26 selected roster: season unspecified"
			],
			[
				"1n9x",
				"Gerald Glass",
				1,
				195.6,
				108.862,
				77,
				87,
				"k[^[OIec",
				"HISTORICAL_ESTIMATE 1991-92; 2K27 selected roster: season unspecified"
			],
			[
				"1o56",
				"Jerry Reynolds",
				11,
				203.2,
				92.986,
				76,
				83,
				"]cgfQQgb",
				"HISTORICAL_ESTIMATE 1989-90; 2K26 selected roster: season unspecified"
			],
			[
				"lu",
				"Gerald Wilkins",
				1,
				198.1,
				102.058,
				80,
				82,
				"iekdPRf`",
				"HISTORICAL_ESTIMATE 1986-87; 2K26 selected roster: season unspecified"
			],
			[
				"29",
				"Jeff Grayer",
				0,
				195.6,
				95.254,
				73,
				82,
				"ZYWjPJi^",
				"HISTORICAL_ESTIMATE 1991-92; 2K26 selected roster: season unspecified"
			],
			[
				"ov",
				"Tyrone Corbin",
				9,
				198.1,
				102.058,
				82,
				82,
				"]cldKhic",
				"HISTORICAL_ESTIMATE 1990-91; 2K26 selected roster: season unspecified"
			],
			[
				"ox",
				"Tim Perry",
				7,
				205.7,
				99.79,
				79,
				83,
				"YiTMfqda",
				"HISTORICAL_ESTIMATE 1991-92; 2K26 selected roster: season unspecified"
			],
			[
				"9",
				"Sedale Threatt",
				2,
				188,
				79.379,
				80,
				83,
				"`UwkIDig",
				"HISTORICAL_ESTIMATE 1991-92, 1992-93; 2K26 selected roster: season unspecified"
			],
			[
				"p2",
				"Bimbo Coles",
				3,
				182.9,
				82.554,
				77,
				83,
				"cRvZDHeh",
				"HISTORICAL_ESTIMATE 1995-96; 2K26 selected roster: season unspecified"
			],
			[
				"pc",
				"Rafael Addison",
				9,
				200.7,
				109.316,
				72,
				82,
				"YPYb]Ld]",
				"2K26 selected roster: season unspecified"
			],
			[
				"po",
				"Anthony Goldwire",
				3,
				185.4,
				82.554,
				74,
				83,
				"kJmT?DeW",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"pp",
				"Sean Higgins",
				11,
				205.7,
				92.986,
				72,
				83,
				"eYCXZdVU",
				"2K26 selected roster: season unspecified"
			],
			[
				"q5",
				"Ennis Whatley",
				4,
				190.5,
				80.286,
				77,
				82,
				"`QptHG`p",
				"HISTORICAL_ESTIMATE 1983-84; 2K26 selected roster: season unspecified"
			],
			[
				"qj",
				"Samaki Walker",
				12,
				205.7,
				108.862,
				75,
				83,
				"]hD_RqYS",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"qm",
				"Vitaly Potapenko",
				8,
				208.3,
				127.006,
				76,
				82,
				"VdKIZjW^",
				"HISTORICAL_ESTIMATE 1998-99; 2K26 selected roster: season unspecified"
			],
			[
				"qu",
				"Jerome Williams",
				7,
				205.7,
				93.44,
				76,
				83,
				"XbQ[Pqb[",
				"HISTORICAL_ESTIMATE 2002-03; 2K26 selected roster: season unspecified"
			],
			[
				"qw",
				"Priest Lauderdale",
				6,
				223.5,
				147.418,
				68,
				87,
				"GS5F^^KO",
				"2K27 selected roster: season unspecified"
			],
			[
				"qx",
				"Travis Knight",
				6,
				213.4,
				106.594,
				73,
				82,
				"LZ?D`fYM",
				"HISTORICAL_ESTIMATE 1997-98; 2K26 selected roster: season unspecified"
			],
			[
				"2p",
				"Ron Grandison",
				5,
				198.1,
				97.522,
				69,
				82,
				"QVLER]`R",
				"2K26 selected roster: season unspecified"
			],
			[
				"r9",
				"Efthimios Rentzias",
				8,
				210.8,
				117.934,
				70,
				82,
				"a_NFOTZQ",
				"2K26 selected roster: season unspecified"
			],
			[
				"rb",
				"Moochie Norris",
				3,
				185.4,
				85.275,
				74,
				83,
				"dOnYFLb[",
				"HISTORICAL_ESTIMATE 2001-02; 2K26 selected roster: season unspecified"
			],
			[
				"2z",
				"Dale Ellis",
				10,
				200.7,
				92.986,
				88,
				82,
				"vefdPTjm",
				"2K26 selected roster: Oklahoma City Thunder"
			],
			[
				"11x",
				"Xavier McDaniel",
				5,
				200.7,
				97.522,
				87,
				82,
				"nlbggeon",
				"2K26 selected roster: Oklahoma City Thunder"
			],
			[
				"j9",
				"Joe Smith",
				12,
				208.3,
				102.058,
				82,
				83,
				"glU]gkib",
				"2K26 selected roster: season unspecified"
			],
			[
				"yvyw",
				"Malik Beasley",
				0,
				193,
				84.822,
				80,
				82,
				"nb^RHDha",
				"2K25 selected roster: Detroit Pistons"
			],
			[
				"yxfm",
				"Brandon Clarke",
				8,
				203.2,
				97.522,
				80,
				82,
				"`kUdfan`",
				"2K25 selected roster: Memphis Grizzlies"
			],
			[
				"1b",
				"Wayman Tisdale",
				7,
				205.7,
				117.934,
				80,
				83,
				"ZiMT_ci[",
				"2K26 selected roster: season unspecified"
			],
			[
				"2w",
				"Benoit Benjamin",
				6,
				213.4,
				113.398,
				79,
				82,
				"ZiMPgnWd",
				"2K26 selected roster: season unspecified"
			],
			[
				"80",
				"Armen Gilliam",
				11,
				205.7,
				104.326,
				79,
				84,
				"_kXV]aaa",
				"2K27 selected roster: season unspecified"
			],
			[
				"ca",
				"Pervis Ellison",
				8,
				205.7,
				95.254,
				79,
				82,
				"XnDRfkba",
				"2K26 selected roster: season unspecified"
			],
			[
				"242",
				"Andre Iguodala",
				1,
				198,
				94,
				88,
				85,
				"jnpuocrp",
				"2K24 All-Time Philadelphia 76ers OVR; calibrated profile"
			],
			[
				"1v7",
				"Tayshaun Prince",
				5,
				206,
				98,
				83,
				90,
				"leakb[gq",
				"HISTORICAL_ESTIMATE: 2K6 83 peak; user-approved native24 profile"
			],
			[
				"1h9",
				"Wang Zhizhi",
				8,
				216,
				129,
				72,
				82,
				"fZE@XUSX",
				"2K26 archived MyNBA; explicit native24 mapping/calibration"
			],
			[
				"1tu",
				"Mengke Bateer",
				6,
				211,
				132,
				67,
				80,
				"RRH8S_KX",
				"HISTORICAL_ESTIMATE: conservative public-career role model"
			],
			[
				"4b8c",
				"Sun Yue",
				2,
				206,
				93,
				67,
				75,
				"SMb^IE`X",
				"HISTORICAL_ESTIMATE: conservative public-career role model"
			],
			[
				"yvzd",
				"Zhou Qi",
				8,
				216,
				95,
				69,
				78,
				"b^8ObbaK",
				"2K18 archived MyNBA; explicit native24 mapping/calibration"
			],
			[
				"fiba:181274",
				"Ding Yanyuhang",
				1,
				200,
				91,
				70,
				60,
				"`TZP@E]T",
				"HISTORICAL_ESTIMATE: conservative public-career role model"
			],
			[
				"yyq2",
				"Cole Swider",
				11,
				203.2,
				99.79,
				70,
				85,
				"gWJEYPUY",
				"2K25 archived MyNBA; explicit native24 mapping/calibration"
			],
			[
				"yx19",
				"Wenyen Gabriel",
				8,
				205.74,
				92.986,
				75,
				81,
				"abTQ`e`[",
				"2K24 archived MyNBA; explicit native24 mapping/calibration"
			],
			[
				"yx6k",
				"Juan Toscano-Anderson",
				11,
				198.12,
				94.801,
				75,
				84,
				"fZ^Y[Va`",
				"2K22 archived MyNBA; explicit native24 mapping/calibration"
			],
			[
				"kj",
				"Rasheed Wallace",
				7,
				211,
				104,
				89,
				86,
				"ogW`tggu",
				"HISTORICAL_ESTIMATE: NBA 2000-01 POR / 2005-06 DET"
			]
		];
		for (const row of players) if (!row[0].includes(":")) row[0] = "nba:" + parseInt(row[0], 36);
		const positions = [
			["SG", "SF"],
			["SF", "SG"],
			["PG", "SG"],
			["PG"],
			["SG", "PG"],
			["SF", "PF"],
			["C"],
			["PF", "C"],
			["C", "PF"],
			["SF"],
			["SG"],
			["PF", "SF"],
			["PF"],
			["SF", "PG"],
			["PG", "SF"]
		];
		for (const row of players) row[2] = positions[row[2]].slice();
		const attributes = "!#$%&'()*+,-./0123456789:;=?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz{|}~";
		for (const row of players) row[7] = Array.from(row[7], (value) => attributes.indexOf(value) + 10);
		return {
			version: "expanded-real-932-historical-uplift-412.v1+iguodala.v1+prince.v1+eight-intake.v1",
			players,
			candidateRookieCeilingIds: [
				"nba:101115",
				"nba:436",
				"nba:894",
				"nba:76",
				"nba:76362",
				"nba:78482",
				"nba:201569",
				"nba:375",
				"nba:2246",
				"nba:76983",
				"nba:49",
				"nba:1749",
				"nba:1630560",
				"nba:76539",
				"nba:77533",
				"nba:2571",
				"nba:52",
				"nba:76826",
				"nba:895",
				"nba:1622",
				"nba:2211",
				"nba:1719",
				"nba:77554",
				"nba:238",
				"nba:699",
				"nba:923",
				"nba:2403",
				"nba:78014",
				"nba:199",
				"nba:64",
				"nba:77618",
				"nba:1006",
				"nba:420",
				"nba:202704",
				"nba:1381",
				"nba:201166",
				"nba:221",
				"nba:1631093",
				"nba:2760",
				"nba:258",
				"nba:922",
				"nba:229",
				"nba:1517",
				"nba:77175",
				"nba:201171",
				"nba:76027",
				"nba:201959",
				"nba:202684",
				"nba:1952",
				"nba:76599",
				"nba:9",
				"nba:2229",
				"nba:2201",
				"nba:786",
				"nba:265",
				"nba:915",
				"nba:1005",
				"nba:101154",
				"nba:448",
				"nba:216",
				"nba:911",
				"nba:77012",
				"nba:76093",
				"nba:246",
				"nba:21",
				"nba:762",
				"nba:219",
				"nba:935",
				"nba:722",
				"nba:2400",
				"nba:1899",
				"nba:328",
				"nba:278",
				"nba:2047",
				"nba:109",
				"nba:892",
				"nba:2217",
				"nba:201954",
				"nba:1134",
				"nba:203",
				"nba:76497",
				"nba:201168",
				"nba:1507",
				"nba:1510",
				"nba:202336",
				"nba:101126",
				"nba:2250",
				"nba:371",
				"nba:335",
				"nba:1630175",
				"nba:78190",
				"nba:197",
				"nba:2049",
				"nba:1501",
				"nba:77484",
				"nba:1088",
				"nba:202323",
				"nba:1627824",
				"nba:78146",
				"nba:76680",
				"nba:77905",
				"nba:703",
				"nba:289",
				"nba:953",
				"nba:201596",
				"nba:53",
				"nba:2555",
				"nba:1725",
				"nba:77973",
				"nba:123",
				"nba:77019",
				"nba:1000",
				"nba:78304",
				"nba:202389",
				"nba:1541",
				"nba:202697",
				"nba:201162",
				"nba:2440",
				"nba:200757",
				"nba:1502",
				"nba:1515",
				"nba:198",
				"nba:965",
				"nba:200826",
				"nba:201580",
				"nba:2570",
				"nba:2554",
				"nba:1737",
				"nba:200758",
				"nba:2585",
				"nba:1498",
				"nba:897",
				"nba:202",
				"nba:783",
				"nba:156",
				"nba:203967",
				"nba:1628365",
				"nba:244",
				"nba:445",
				"nba:76526",
				"nba:76887",
				"nba:201600",
				"nba:1626166",
				"nba:2036",
				"nba:200789",
				"nba:376",
				"nba:101124",
				"nba:2198",
				"nba:1125",
				"nba:77106",
				"nba:1442",
				"nba:77034",
				"nba:248",
				"nba:201175",
				"nba:201164",
				"nba:369",
				"nba:201147",
				"nba:990",
				"nba:2033",
				"nba:179",
				"nba:930",
				"nba:201988",
				"nba:2436",
				"nba:1508",
				"nba:2748",
				"nba:30",
				"nba:902",
				"nba:718",
				"nba:932",
				"nba:145",
				"nba:696",
				"nba:164",
				"nba:941",
				"nba:76441",
				"nba:1628449",
				"nba:356",
				"nba:2404",
				"nba:101133",
				"nba:2038",
				"nba:333",
				"nba:1474",
				"nba:1628420",
				"nba:2757",
				"nba:1863",
				"nba:201975",
				"nba:101235",
				"nba:1533",
				"nba:128",
				"nba:140",
				"nba:2067",
				"nba:2592",
				"nba:76616",
				"nba:753",
				"nba:2212",
				"nba:1853",
				"nba:201228",
				"nba:76821",
				"nba:458",
				"nba:202361",
				"nba:2124",
				"nba:203521",
				"nba:77377",
				"nba:202709",
				"nba:2410",
				"nba:200769",
				"nba:461",
				"nba:763",
				"nba:200081",
				"nba:283",
				"nba:761",
				"nba:324",
				"nba:400",
				"nba:731",
				"nba:2556",
				"nba:203493",
				"nba:2427",
				"nba:203100",
				"nba:194",
				"nba:1631",
				"nba:200783",
				"nba:1902",
				"nba:203382",
				"nba:101236",
				"nba:76453",
				"nba:77054",
				"nba:1751",
				"nba:679",
				"nba:101131",
				"nba:77946",
				"nba:202720",
				"nba:77438",
				"nba:2575",
				"nba:2679",
				"nba:1709",
				"nba:2056",
				"nba:15",
				"nba:966",
				"nba:417",
				"nba:78375",
				"nba:958",
				"nba:416",
				"nba:2407",
				"nba:173",
				"nba:2206",
				"nba:2562",
				"nba:200761",
				"nba:201589",
				"nba:200796",
				"nba:1542",
				"nba:200779",
				"nba:940",
				"nba:1924",
				"nba:2042",
				"nba:2294",
				"nba:203895",
				"nba:95",
				"nba:1627746",
				"nba:201575",
				"nba:1761",
				"nba:906",
				"nba:2412",
				"nba:468",
				"nba:1548",
				"nba:2230",
				"nba:101155",
				"nba:2411",
				"nba:85",
				"nba:2073",
				"nba:2568",
				"nba:1628998",
				"nba:2429",
				"nba:2545",
				"nba:101177",
				"nba:76365",
				"nba:2137",
				"nba:76290",
				"nba:1908",
				"nba:55",
				"nba:77047",
				"nba:1565",
				"nba:1928",
				"nba:2239",
				"nba:1425",
				"nba:1629629",
				"nba:279",
				"nba:203957",
				"nba:101128",
				"nba:1921",
				"nba:174",
				"nba:927",
				"nba:2039",
				"nba:1531",
				"nba:2446",
				"nba:2501",
				"nba:1742",
				"nba:1731",
				"nba:2209",
				"nba:101144",
				"nba:2574",
				"nba:170",
				"nba:101129",
				"nba:2588",
				"nba:76247",
				"nba:78417",
				"nba:955",
				"nba:399",
				"nba:1631246",
				"nba:781",
				"nba:76001",
				"nba:2567",
				"nba:101121",
				"nba:200749",
				"nba:351",
				"nba:924",
				"nba:1732",
				"nba:2424",
				"nba:2205",
				"nba:386",
				"nba:692",
				"nba:685",
				"nba:54",
				"nba:1521",
				"nba:1479",
				"nba:962",
				"nba:41",
				"nba:78110",
				"nba:239",
				"nba:2035",
				"nba:994",
				"nba:680",
				"nba:1630548",
				"nba:42",
				"nba:983",
				"nba:1727",
				"nba:2098",
				"nba:203186",
				"nba:201985",
				"nba:138",
				"nba:101120",
				"nba:201604",
				"nba:359",
				"nba:202332",
				"nba:1901",
				"nba:1629726",
				"nba:1114",
				"nba:2553",
				"nba:2215",
				"nba:78381",
				"nba:1380",
				"nba:1073",
				"nba:1594",
				"nba:101142",
				"nba:1763",
				"nba:355",
				"nba:202333",
				"nba:1559",
				"nba:1916",
				"nba:61",
				"nba:2563",
				"nba:1627745",
				"nba:2484",
				"nba:201590",
				"nba:291",
				"nba:1922",
				"nba:1956",
				"nba:202399",
				"nba:2408",
				"nba:380",
				"nba:201967",
				"nba:697",
				"nba:281",
				"nba:1505",
				"nba:67",
				"nba:203995",
				"nba:82",
				"nba:672",
				"nba:1728",
				"nba:969",
				"nba:2457",
				"nba:101249",
				"nba:2416",
				"nba:76713",
				"nba:1110",
				"nba:2624",
				"nba:766",
				"nba:81",
				"nba:1886",
				"nba:200811",
				"nba:1960",
				"nba:475",
				"nba:2260",
				"nba:200760",
				"nba:1629610",
				"nba:116",
				"nba:323",
				"nba:2767",
				"nba:201591",
				"nba:200764",
				"nba:1667",
				"nba:1519",
				"nba:201991",
				"nba:1915",
				"nba:2441",
				"nba:2055",
				"nba:200780",
				"nba:292",
				"nba:201616",
				"nba:1724",
				"nba:2417",
				"nba:2261",
				"nba:738",
				"nba:101158"
			]
		};
	})();
	d["salaryContracts"] = (function() {
		const keys = [
			"canonicalPlayerId",
			"nbaPlayerId",
			"sourcePlayerId",
			"sourcePlayerName",
			"sourceTeamId",
			"matchType",
			"salaryByYear",
			"guaranteedByYear",
			"optionByYear",
			"futureFreeAgencyStatus"
		], rows = [
			[
				"nba:1626156",
				"1626156",
				"1901000000467946",
				"拉塞尔",
				"1901000000501313",
				"auto",
				[597e4],
				[597e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1626157",
				"1626157",
				"1901000000468026",
				"唐斯",
				"1901000000501273",
				"auto",
				[5725e4, 6119e4],
				[5725e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1626162",
				"1626162",
				"1901000000468242",
				"乌布雷",
				"1901000000501292",
				"auto",
				[805e4, 845e4],
				[805e4, 845e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1626164",
				"1626164",
				"1901000000468095",
				"布克",
				"1901000000501327",
				"auto",
				[
					5708e4,
					6102e4,
					6407e4,
					6919e4
				],
				[
					5708e4,
					6102e4,
					6407e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1626167",
				"1626167",
				"1901000000467917",
				"特纳",
				"1901000000501294",
				"auto",
				[
					2658e4,
					2785e4,
					2912e4
				],
				[
					2658e4,
					2785e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1626168",
				"1626168",
				"1901000000468261",
				"莱尔斯",
				"1901000000501315",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1626171",
				"1626171",
				"1901000000467768",
				"波蒂斯",
				"1901000000501267",
				"auto",
				[1452e4, 156e5],
				[1452e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1626172",
				"1626172",
				"1901000000467889",
				"卢尼",
				"1901000000501323",
				"manual",
				[388e4],
				[388e4],
				["NONE"],
				null
			],
			[
				"nba:1626181",
				"1626181",
				"1901000000468290",
				"鲍威尔",
				"1901000000501286",
				"auto",
				[215e5, 2258e4],
				[215e5, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1626204",
				"1626204",
				"1901000000467955",
				"小南斯",
				"1901000000501292",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1626209",
				"1626209",
				"1901000000468077",
				"马里奥-海佐尼亚",
				"1901000000501288",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1626220",
				"1626220",
				"1901000000472606",
				"奥尼尔",
				"1901000000501334",
				"auto",
				[1138e4, 1213e4],
				[1138e4, 1213e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1627732",
				"1627732",
				"1901000000469186",
				"西蒙斯",
				"1901000000501321",
				"auto",
				[35e5],
				[35e5],
				["NONE"],
				null
			],
			[
				"nba:1627734",
				"1627734",
				"1901000000469304",
				"萨博尼斯",
				"1901000000501321",
				"auto",
				[4547e4, 4861e4],
				[4547e4, 4861e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1627739",
				"1627739",
				"1901000000469234",
				"邓恩",
				"1901000000501333",
				"auto",
				[568e4],
				[568e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627741",
				"1627741",
				"1901000000469245",
				"希尔德",
				"1901000000501334",
				"auto",
				[966e4, 101e5],
				[966e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1627742",
				"1627742",
				"1901000000469196",
				"英格拉姆",
				"1901000000501333",
				"manual",
				[4e7, 419e5],
				[4e7, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1627747",
				"1627747",
				"1901000000469457",
				"勒维尔",
				"1901000000501294",
				"auto",
				[1481e4],
				[1481e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627749",
				"1627749",
				"1901000000469362",
				"默里",
				"1901000000501296",
				"manual",
				[
					336e5,
					3162e4,
					47e6
				],
				[
					336e5,
					0,
					47e6
				],
				[
					"NONE",
					"PLAYER_OPTION",
					"NONE"
				],
				null
			],
			[
				"nba:1627750",
				"1627750",
				"1901000000469225",
				"默里",
				"1901000000501301",
				"manual",
				[
					5011e4,
					5382e4,
					5753e4
				],
				[
					5011e4,
					5382e4,
					5753e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1627751",
				"1627751",
				"1901000000469254",
				"珀尔特尔",
				"1901000000501298",
				"auto",
				[
					195e5,
					273e5,
					2948e4,
					273e5
				],
				[
					195e5,
					273e5,
					2948e4,
					273e5
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1627752",
				"1627752",
				"1901000000469437",
				"普林斯",
				"1901000000501290",
				"auto",
				[382e4],
				[382e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627759",
				"1627759",
				"1901000000469215",
				"布朗",
				"1901000000501281",
				"manual",
				[
					5708e4,
					6102e4,
					6495e4
				],
				[
					5708e4,
					6102e4,
					6495e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1627777",
				"1627777",
				"1901000000469703",
				"尼昂",
				"1901000000501331",
				"auto",
				[388e4],
				[388e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627780",
				"1627780",
				"1901000000470500",
				"佩顿二世",
				"1901000000501331",
				"auto",
				[388e4],
				[388e4],
				["NONE"],
				null
			],
			[
				"nba:1627783",
				"1627783",
				"1901000000469693",
				"西亚卡姆",
				"1901000000501292",
				"auto",
				[4907e4, 5245e4],
				[4907e4, 5245e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1627826",
				"1627826",
				"1901000000469534",
				"祖巴茨",
				"1901000000501292",
				"auto",
				[1955e4, 21e6],
				[1955e4, 21e6],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1627827",
				"1627827",
				"1901000000469723",
				"芬尼-史密斯",
				"1901000000501284",
				"auto",
				[
					142e5,
					1334e4,
					1334e4
				],
				[
					142e5,
					1334e4,
					1334e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1627832",
				"1627832",
				"1901000000470386",
				"范弗利特",
				"1901000000501311",
				"manual",
				[25e6],
				[25e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627884",
				"1627884",
				"1901000000470589",
				"琼斯",
				"1901000000501333",
				"auto",
				[1048e4],
				[1048e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1627936",
				"1627936",
				"1901000000470668",
				"卡鲁索",
				"1901000000501329",
				"auto",
				[
					1955e4,
					21e6,
					2245e4
				],
				[
					1955e4,
					21e6,
					2245e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628368",
				"1628368",
				"1901000000470813",
				"福克斯",
				"1901000000501317",
				"auto",
				[
					498e5,
					5378e4,
					5777e4,
					6175e4
				],
				[
					498e5,
					5378e4,
					5777e4,
					6175e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628369",
				"1628369",
				"1901000000470803",
				"塔图姆",
				"1901000000501263",
				"auto",
				[
					5846e4,
					6279e4,
					6712e4,
					7145e4
				],
				[
					5846e4,
					6279e4,
					6712e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628370",
				"1628370",
				"1901000000470843",
				"蒙克",
				"1901000000501321",
				"auto",
				[2019e4, 2158e4],
				[2019e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1628371",
				"1628371",
				"1901000000470822",
				"艾萨克",
				"1901000000501279",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1628374",
				"1628374",
				"1901000000470863",
				"马尔卡宁",
				"1901000000501320",
				"auto",
				[
					4611e4,
					4982e4,
					5354e4
				],
				[
					4611e4,
					4982e4,
					5354e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628378",
				"1628378",
				"1901000000471488",
				"米切尔",
				"1901000000501288",
				"auto",
				[
					5011e4,
					6091e4,
					6578e4,
					7066e4,
					7553e4
				],
				[
					5011e4,
					6091e4,
					6578e4,
					7066e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628379",
				"1628379",
				"1901000000471438",
				"肯纳德",
				"1901000000501327",
				"auto",
				[606e4, 637e4],
				[606e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:1628380",
				"1628380",
				"1901000000471087",
				"科林斯",
				"1901000000501286",
				"auto",
				[85e5, 85e5],
				[85e5, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1628381",
				"1628381",
				"1901000000471398",
				"科林斯",
				"1901000000501290",
				"auto",
				[
					17e6,
					17e6,
					17e6
				],
				[
					17e6,
					17e6,
					17e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628384",
				"1628384",
				"1901000000471468",
				"阿奴诺比",
				"1901000000501273",
				"manual",
				[
					425e5,
					4543e4,
					4836e4
				],
				[
					425e5,
					4543e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628386",
				"1628386",
				"1901000000470885",
				"阿伦",
				"1901000000501288",
				"auto",
				[
					28e6,
					3e7,
					32e6
				],
				[
					28e6,
					3e7,
					32e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628389",
				"1628389",
				"1901000000471478",
				"阿德巴约",
				"1901000000501267",
				"auto",
				[
					4949e4,
					5345e4,
					5741e4
				],
				[
					4949e4,
					5345e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628392",
				"1628392",
				"1901000000476547",
				"哈尔滕施泰因",
				"1901000000501329",
				"auto",
				[
					2315e4,
					25e6,
					2685e4
				],
				[
					2315e4,
					25e6,
					2685e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628398",
				"1628398",
				"1901000000471142",
				"库兹马",
				"1901000000501294",
				"auto",
				[2035e4],
				[2035e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1628401",
				"1628401",
				"1901000000471204",
				"怀特",
				"1901000000501263",
				"auto",
				[
					3035e4,
					326e5,
					3484e4
				],
				[
					3035e4,
					326e5,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628404",
				"1628404",
				"1901000000471266",
				"哈特",
				"1901000000501273",
				"auto",
				[2092e4, 2238e4],
				[2092e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1628415",
				"1628415",
				"1901000000471353",
				"布鲁克斯",
				"1901000000501327",
				"auto",
				[
					1999e4,
					2253e4,
					2433e4,
					2614e4
				],
				[
					1999e4,
					2253e4,
					2433e4,
					2614e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1628418",
				"1628418",
				"1901000000471278",
				"布莱恩特",
				"1901000000501288",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1628960",
				"1628960",
				"1901000000473075",
				"阿伦",
				"1901000000501334",
				"auto",
				[1813e4, 1938e4],
				[1813e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1628964",
				"1628964",
				"1901000000472980",
				"班巴",
				"1901000000501320",
				"auto",
				[351e4, 37e5],
				[351e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1628969",
				"1628969",
				"1901000000473168",
				"布里奇斯",
				"1901000000501273",
				"auto",
				[
					3348e4,
					3616e4,
					3884e4,
					4152e4
				],
				[
					3348e4,
					3616e4,
					3884e4,
					4152e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1628970",
				"1628970",
				"1901000000470874",
				"布里奇斯",
				"1901000000501327",
				"auto",
				[2283e4, 342e5],
				[2283e4, 342e5],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1628973",
				"1628973",
				"1901000000473521",
				"布伦森",
				"1901000000501273",
				"auto",
				[
					3774e4,
					4054e4,
					4333e4
				],
				[
					3774e4,
					4054e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628975",
				"1628975",
				"1901000000473478",
				"卡特",
				"1901000000501279",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1628976",
				"1628976",
				"1901000000473199",
				"卡特",
				"1901000000501279",
				"manual",
				[
					181e5,
					1955e4,
					21e6
				],
				[
					181e5,
					1955e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628978",
				"1628978",
				"1901000000473232",
				"迪温琴佐",
				"1901000000501315",
				"auto",
				[1254e4],
				[1254e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1628983",
				"1628983",
				"1901000000473221",
				"亚历山大",
				"1901000000501329",
				"auto",
				[
					4081e4,
					6064e4,
					6549e4,
					7034e4,
					7519e4
				],
				[
					4081e4,
					6064e4,
					6549e4,
					7034e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628989",
				"1628989",
				"1901000000473703",
				"赫尔特",
				"1901000000501290",
				"manual",
				[
					951e4,
					875e4,
					875e4
				],
				[
					951e4,
					875e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628991",
				"1628991",
				"1901000000473723",
				"杰克逊",
				"1901000000501320",
				"auto",
				[
					49e6,
					505e5,
					52e6,
					535e5
				],
				[
					49e6,
					505e5,
					52e6,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1628997",
				"1628997",
				"1901000000473097",
				"马丁",
				"1901000000501300",
				"auto",
				[1e7, 937e4],
				[1e7, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1629001",
				"1629001",
				"1901000000473489",
				"梅尔顿",
				"1901000000501331",
				"auto",
				[606e4, 637e4],
				[606e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:1629004",
				"1629004",
				"1901000000469604",
				"米哈伊柳克",
				"1901000000501320",
				"auto",
				[385e4, 403e4],
				[385e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1629006",
				"1629006",
				"1901000000473544",
				"奥科吉",
				"1901000000501320",
				"auto",
				[6e6, 6e6],
				[6e6, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1629008",
				"1629008",
				"1901000000472937",
				"小波特",
				"1901000000501336",
				"auto",
				[4081e4],
				[4081e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629011",
				"1629011",
				"1901000000473334",
				"罗宾逊",
				"1901000000501263",
				"auto",
				[
					1504e4,
					158e5,
					1655e4
				],
				[
					1504e4,
					158e5,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1629012",
				"1629012",
				"1901000000473158",
				"塞克斯顿",
				"1901000000501323",
				"auto",
				[937e4, 983e4],
				[937e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:1629013",
				"1629013",
				"1901000000473415",
				"沙梅特",
				"1901000000501273",
				"auto",
				[
					549e4,
					574e4,
					616e4,
					659e4
				],
				[
					549e4,
					574e4,
					616e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1629014",
				"1629014",
				"1901000000473278",
				"西蒙斯",
				"1901000000501281",
				"auto",
				[6e6, 63e5],
				[6e6, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1629018",
				"1629018",
				"1901000000473425",
				"特伦特",
				"1901000000501294",
				"auto",
				[
					152e5,
					164e5,
					164e5,
					16e6
				],
				[
					152e5,
					164e5,
					164e5,
					16e6
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629020",
				"1629020",
				"1901000000473565",
				"范德比尔特",
				"1901000000501323",
				"auto",
				[1243e4, 1329e4],
				[1243e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1629021",
				"1629021",
				"1901000000473531",
				"瓦格纳",
				"1901000000501336",
				"auto",
				[9e6, 945e4],
				[9e6, 945e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629023",
				"1629023",
				"1901000000479619",
				"华盛顿",
				"1901000000501300",
				"auto",
				[
					1981e4,
					214e5,
					2298e4,
					2457e4
				],
				[
					1981e4,
					214e5,
					2298e4,
					2457e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629026",
				"1629026",
				"1901000000476515",
				"肯里奇",
				"1901000000501329",
				"auto",
				[5e6],
				[5e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629027",
				"1629027",
				"1901000000473118",
				"杨",
				"1901000000501283",
				"manual",
				[
					4949e4,
					5048e4,
					5444e4,
					584e5
				],
				[
					4949e4,
					5048e4,
					5444e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1629028",
				"1629028",
				"1901000000472917",
				"艾顿",
				"1901000000501283",
				"auto",
				[81e5],
				[81e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629029",
				"1629029",
				"1901000000472223",
				"东契奇",
				"1901000000501323",
				"auto",
				[
					4964e4,
					5361e4,
					5758e4
				],
				[
					4964e4,
					5361e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1629048",
				"1629048",
				"1901000000472993",
				"比塔泽",
				"1901000000501279",
				"auto",
				[761e4],
				[761e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629057",
				"1629057",
				"1901000000473257",
				"威廉姆斯",
				"1901000000501325",
				"auto",
				[
					14e6,
					145e5,
					15e6
				],
				[
					14e6,
					145e5,
					15e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629060",
				"1629060",
				"1901000000479381",
				"八村垒",
				"1901000000501333",
				"auto",
				[14e6, 14e6],
				[14e6, 0],
				["NONE", "TEAM_OPTION"],
				null
			],
			[
				"nba:1629111",
				"1629111",
				"880449741840711680",
				"兰代尔",
				"1901000000501284",
				"auto",
				[141e5],
				[141e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629130",
				"1629130",
				"1901000000476460",
				"罗宾逊",
				"1901000000501290",
				"auto",
				[1599e4, 1515e4],
				[1599e4, 1515e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629162",
				"1629162",
				"1901000000476700",
				"麦克劳克林",
				"1901000000501317",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				null
			],
			[
				"nba:1629611",
				"1629611",
				"1901000000480199",
				"曼",
				"1901000000501336",
				"manual",
				[155e5, 16e6],
				[155e5, 16e6],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629614",
				"1629614",
				"981260219252211712",
				"内姆布哈德",
				"1901000000501292",
				"auto",
				[1955e4, 21e6],
				[1955e4, 21e6],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629618",
				"1629618",
				"1133425317570936832",
				"皮克特",
				"1901000000501333",
				"auto",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629622",
				"1629622",
				"1901000051664767",
				"斯特鲁斯",
				"1901000000501333",
				"manual",
				[1666e4],
				[1666e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629627",
				"1629627",
				"1901000000479294",
				"威廉森",
				"1901000000501296",
				"manual",
				[4217e4, 4489e4],
				[4217e4, 4489e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629628",
				"1629628",
				"1901000000479304",
				"巴雷特",
				"1901000000501298",
				"auto",
				[2962e4],
				[2962e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629630",
				"1629630",
				"1901000000479370",
				"莫兰特",
				"1901000000501325",
				"auto",
				[4217e4, 4489e4],
				[4217e4, 4489e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629631",
				"1629631",
				"1901000000479510",
				"亨特",
				"1901000000501321",
				"auto",
				[2491e4],
				[2491e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629632",
				"1629632",
				"1901000000479560",
				"怀特",
				"1901000000501334",
				"auto",
				[
					2681e4,
					2467e4,
					2252e4
				],
				[
					2681e4,
					2467e4,
					2252e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629636",
				"1629636",
				"1901000000479522",
				"加兰",
				"1901000000501333",
				"auto",
				[4217e4, 4489e4],
				[4217e4, 4489e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629637",
				"1629637",
				"1901000000479499",
				"海斯",
				"1901000000501320",
				"auto",
				[6e6, 6e6],
				[6e6, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1629638",
				"1629638",
				"1901000000479607",
				"沃克",
				"1901000000501284",
				"auto",
				[
					144e5,
					1516e4,
					1592e4
				],
				[
					144e5,
					1516e4,
					1592e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1629639",
				"1629639",
				"1901000000479630",
				"希罗",
				"1901000000501294",
				"auto",
				[33e6],
				[33e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629640",
				"1629640",
				"1901000000479596",
				"约翰逊",
				"1901000000501317",
				"auto",
				[175e5],
				[175e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629645",
				"1629645",
				"1901000000479644",
				"波特",
				"1901000000501294",
				"auto",
				[539e4],
				[539e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629646",
				"1629646",
				"880449714011504640",
				"查尔斯-巴锡",
				"1901000000501331",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				null
			],
			[
				"nba:1629651",
				"1629651",
				"1901000000480126",
				"克拉克斯顿",
				"1901000000501286",
				"auto",
				[2386e4, 2159e4],
				[2386e4, 2159e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1629652",
				"1629652",
				"1901000000479763",
				"多尔特",
				"1901000000501284",
				"auto",
				[1772e4],
				[1772e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629655",
				"1629655",
				"1901000000479850",
				"加福德",
				"1901000000501300",
				"auto",
				[
					1726e4,
					1813e4,
					1899e4
				],
				[
					1726e4,
					1813e4,
					1899e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629656",
				"1629656",
				"880449712333783040",
				"格兰姆斯",
				"1901000000501323",
				"manual",
				[
					1395e4,
					1465e4,
					1535e4,
					1605e4
				],
				[
					1395e4,
					1465e4,
					1535e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1629660",
				"1629660",
				"1901000000479677",
				"杰罗姆",
				"1901000000501313",
				"manual",
				[922e4, 966e4],
				[922e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1629661",
				"1629661",
				"1901000000479714",
				"约翰逊",
				"1901000000501301",
				"auto",
				[2363e4],
				[2363e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629673",
				"1629673",
				"1901000000480021",
				"普尔",
				"1901000000501296",
				"manual",
				[3404e4],
				[3404e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629674",
				"1629674",
				"880449752901091328",
				"克塔",
				"1901000000501263",
				"manual",
				[
					267e4,
					125e5,
					135e5,
					145e5,
					155e5
				],
				[
					267e4,
					125e5,
					135e5,
					145e5,
					155e5
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629675",
				"1629675",
				"1901000061064150",
				"里德",
				"1901000000501334",
				"auto",
				[
					2328e4,
					25e6,
					2672e4,
					2845e4
				],
				[
					2328e4,
					25e6,
					2672e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1629680",
				"1629680",
				"1901000000479752",
				"赛布尔",
				"1901000000501323",
				"manual",
				[329e4],
				[329e4],
				["NONE"],
				null
			],
			[
				"nba:1629684",
				"1629684",
				"1901000000479692",
				"格威",
				"1901000000501334",
				"manual",
				[1427e4, 214e4],
				[1427e4, 214e4],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1629723",
				"1629723",
				"1901000040064319",
				"康查尔",
				"1901000000501273",
				"manual",
				[617e4],
				[617e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1629731",
				"1629731",
				"1901000022064308",
				"韦德",
				"1901000000501281",
				"auto",
				[
					9e6,
					945e4,
					99e5,
					1035e4
				],
				[
					9e6,
					945e4,
					99e5,
					1035e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1629750",
				"1629750",
				"1901000051664765",
				"贾文特-格林",
				"1901000000501290",
				"auto",
				[394e4],
				[394e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630162",
				"1630162",
				"781268092490612736",
				"爱德华兹",
				"1901000000501315",
				"auto",
				[
					4907e4,
					5245e4,
					5584e4
				],
				[
					4907e4,
					5245e4,
					5584e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630163",
				"1630163",
				"781351400868151296",
				"鲍尔",
				"1901000000501315",
				"auto",
				[
					4089e4,
					4371e4,
					4653e4,
					619e5
				],
				[
					4089e4,
					4371e4,
					4653e4,
					619e5
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1630164",
				"1630164",
				"781271677760700416",
				"怀斯曼",
				"1901000000501273",
				"auto",
				[302e4],
				[0],
				["TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630166",
				"1630166",
				"787405138733039616",
				"阿夫迪亚",
				"1901000000501325",
				"auto",
				[1313e4, 1188e4],
				[1313e4, 1188e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630167",
				"1630167",
				"781355355761278976",
				"托平",
				"1901000000501292",
				"auto",
				[15e6, 1603e4],
				[15e6, 1603e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630168",
				"1630168",
				"781353853223174144",
				"奥孔古",
				"1901000000501284",
				"auto",
				[161e5, 1688e4],
				[161e5, 1688e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630169",
				"1630169",
				"787405188645257216",
				"哈利伯顿",
				"1901000000501292",
				"auto",
				[
					4907e4,
					5245e4,
					5584e4
				],
				[
					4907e4,
					5245e4,
					5584e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630170",
				"1630170",
				"787405180055322624",
				"瓦塞尔",
				"1901000000501317",
				"auto",
				[
					27e6,
					2465e4,
					27e6
				],
				[
					27e6,
					2465e4,
					27e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630171",
				"1630171",
				"781353233992908800",
				"奥科罗",
				"1901000000501286",
				"auto",
				[1181e4],
				[1181e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630172",
				"1630172",
				"781352350638931968",
				"威廉姆斯",
				"1901000000501286",
				"auto",
				[
					18e6,
					18e6,
					18e6
				],
				[
					18e6,
					18e6,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1630173",
				"1630173",
				"787405145062244352",
				"阿丘瓦",
				"1901000000501321",
				"auto",
				[548e4, 575e4],
				[548e4, 575e4],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1630174",
				"1630174",
				"787405154155495424",
				"内史密斯",
				"1901000000501292",
				"auto",
				[
					11e6,
					1942e4,
					2097e4
				],
				[
					11e6,
					1942e4,
					2097e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630178",
				"1630178",
				"787405151026544640",
				"马克西",
				"1901000000501281",
				"auto",
				[
					4077e4,
					4358e4,
					4639e4
				],
				[
					4077e4,
					4358e4,
					4639e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630180",
				"1630180",
				"787405163395547136",
				"贝",
				"1901000000501296",
				"manual",
				[644e4],
				[644e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630182",
				"1630182",
				"787405181405888512",
				"格林",
				"1901000000501320",
				"auto",
				[1468e4],
				[1468e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630183",
				"1630183",
				"787405166574829568",
				"麦克丹尼尔斯",
				"1901000000501315",
				"auto",
				[
					267e5,
					2854e4,
					3038e4
				],
				[
					267e5,
					2854e4,
					3038e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1630188",
				"1630188",
				"787405187470852096",
				"史密斯",
				"1901000000501286",
				"auto",
				[943e4],
				[943e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630191",
				"1630191",
				"787405163043225600",
				"斯图尔特",
				"1901000000501313",
				"auto",
				[15e6, 15e6],
				[15e6, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630192",
				"1630192",
				"787405173096972288",
				"纳吉",
				"1901000000501301",
				"auto",
				[747e4, 747e4],
				[747e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1630193",
				"1630193",
				"787405149873111040",
				"奎克利",
				"1901000000501298",
				"auto",
				[
					325e5,
					325e5,
					325e5
				],
				[
					325e5,
					325e5,
					325e5
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630194",
				"1630194",
				"787405151508889600",
				"保罗-里德",
				"1901000000501290",
				"auto",
				[56e5],
				[56e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630198",
				"1630198",
				"787405150745526272",
				"乔",
				"1901000000501290",
				"manual",
				[1132e4, 1132e4],
				[1132e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630200",
				"1630200",
				"787405179199684608",
				"琼斯",
				"1901000000501286",
				"auto",
				[8e6, 8e6],
				[8e6, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630202",
				"1630202",
				"787405153639596032",
				"普里查德",
				"1901000000501263",
				"auto",
				[777e4, 83e5],
				[777e4, 83e5],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630208",
				"1630208",
				"787405142050734080",
				"理查兹",
				"1901000000501267",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630217",
				"1630217",
				"787405174401400832",
				"贝恩",
				"1901000000501279",
				"auto",
				[
					3945e4,
					4217e4,
					4489e4
				],
				[
					3945e4,
					4217e4,
					4489e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630224",
				"1630224",
				"880449739206688768",
				"格林",
				"1901000000501327",
				"auto",
				[36e6, 36e6],
				[36e6, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1630228",
				"1630228",
				"880449746970345472",
				"库明加",
				"1901000000501315",
				"auto",
				[606e4, 637e4],
				[606e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:1630230",
				"1630230",
				"787405177991725056",
				"马绍尔",
				"1901000000501300",
				"auto",
				[
					943e4,
					182e5,
					1732e4,
					1668e4
				],
				[
					943e4,
					182e5,
					1732e4,
					1668e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630241",
				"1630241",
				"787405164301516800",
				"梅里尔",
				"1901000000501288",
				"auto",
				[
					916e4,
					984e4,
					1052e4
				],
				[
					916e4,
					984e4,
					1052e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630245",
				"1630245",
				"880449721515114496",
				"多森姆",
				"1901000000501315",
				"manual",
				[
					1931e4,
					2086e4,
					224e5,
					2394e4,
					2549e4
				],
				[
					1931e4,
					2086e4,
					224e5,
					2394e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1630249",
				"1630249",
				"787405170618138624",
				"克雷伊奇",
				"1901000000501325",
				"auto",
				[267e4, 301e4],
				[0, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630256",
				"1630256",
				"787405175751966720",
				"泰特",
				"1901000000501311",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630314",
				"1630314",
				"924527372818972672",
				"威廉姆斯",
				"1901000000501331",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630529",
				"1630529",
				"880449740729221120",
				"琼斯",
				"1901000000501296",
				"auto",
				[
					149e5,
					2086e4,
					2253e4,
					242e5
				],
				[
					149e5,
					2086e4,
					2253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1630530",
				"1630530",
				"880449740263653376",
				"墨菲三世",
				"1901000000501296",
				"auto",
				[
					27e6,
					29e6,
					31e6
				],
				[
					27e6,
					29e6,
					31e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630532",
				"1630532",
				"880449709422936064",
				"瓦格纳",
				"1901000000501279",
				"auto",
				[
					4175e4,
					4485e4,
					4794e4,
					5103e4
				],
				[
					4175e4,
					4485e4,
					4794e4,
					5103e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630533",
				"1630533",
				"880449736232927232",
				"威廉姆斯",
				"1901000000501323",
				"auto",
				[285e4],
				[285e4],
				["NONE"],
				null
			],
			[
				"nba:1630540",
				"1630540",
				"880449711058714624",
				"麦克布莱德",
				"1901000000501273",
				"auto",
				[396e4],
				[396e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630541",
				"1630541",
				"880449746798379008",
				"穆迪",
				"1901000000501331",
				"auto",
				[125e5, 1343e4],
				[125e5, 1343e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630543",
				"1630543",
				"880449723427717120",
				"杰克逊",
				"1901000000501333",
				"auto",
				[7e6, 64e5],
				[7e6, 64e5],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630545",
				"1630545",
				"1253400723845021696",
				"香农",
				"1901000000501315",
				"auto",
				[28e5, 505e4],
				[28e5, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1630549",
				"1630549",
				"880449714678398976",
				"夏普",
				"1901000000501336",
				"auto",
				[1e7, 1e7],
				[1e7, 1e7],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1630551",
				"1630551",
				"880449719149527040",
				"尚帕尼",
				"1901000000501283",
				"manual",
				[267e4, 301e4],
				[267e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630552",
				"1630552",
				"880449707275452416",
				"约翰逊",
				"1901000000501284",
				"auto",
				[
					3e7,
					3e7,
					3e7,
					3e7
				],
				[
					3e7,
					3e7,
					3e7,
					3e7
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630557",
				"1630557",
				"880449702330368000",
				"基斯珀特",
				"1901000000501284",
				"auto",
				[
					1398e4,
					1303e4,
					1303e4
				],
				[
					1398e4,
					1303e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1630558",
				"1630558",
				"880449752443912192",
				"米切尔",
				"1901000000501267",
				"auto",
				[124e5],
				[124e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630559",
				"1630559",
				"880449748539015168",
				"里夫斯",
				"1901000000501323",
				"auto",
				[
					4124e4,
					4295e4,
					4625e4,
					4955e4
				],
				[
					4124e4,
					4295e4,
					4625e4,
					4955e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1630567",
				"1630567",
				"880449718537158656",
				"巴恩斯",
				"1901000000501298",
				"auto",
				[
					4175e4,
					4485e4,
					4794e4,
					5103e4
				],
				[
					4175e4,
					4485e4,
					4794e4,
					5103e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630568",
				"1630568",
				"880449725994631168",
				"加尔扎",
				"1901000000501263",
				"auto",
				[28e5],
				[28e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630570",
				"1630570",
				"880449733737316352",
				"沃特福德",
				"1901000000501296",
				"auto",
				[28e5],
				[0],
				["TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630572",
				"1630572",
				"880449728037257216",
				"马穆凯拉什维利",
				"1901000000501323",
				"manual",
				[
					13e6,
					1235e4,
					13e6,
					1365e4
				],
				[
					13e6,
					1235e4,
					13e6,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1630573",
				"1630573",
				"880449718004482048",
				"豪瑟",
				"1901000000501263",
				"manual",
				[
					1085e4,
					1165e4,
					1246e4
				],
				[
					1085e4,
					1165e4,
					1246e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630574",
				"1630574",
				"981571817179185152",
				"胡克波尔蒂",
				"1901000000501281",
				"manual",
				[34e5],
				[34e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630577",
				"1630577",
				"981615811208675328",
				"尚帕尼",
				"1901000000501317",
				"manual",
				[
					1535e4,
					15e6,
					1465e4
				],
				[
					1535e4,
					15e6,
					1465e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630578",
				"1630578",
				"880449738661429248",
				"申京",
				"1901000000501311",
				"auto",
				[
					3564e4,
					3734e4,
					3904e4,
					3904e4
				],
				[
					3564e4,
					3734e4,
					3904e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1630579",
				"1630579",
				"880449711587196928",
				"西姆斯",
				"1901000000501294",
				"auto",
				[28e5],
				[28e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630581",
				"1630581",
				"880449732185423872",
				"吉迪",
				"1901000000501286",
				"auto",
				[
					25e6,
					25e6,
					25e6
				],
				[
					25e6,
					25e6,
					25e6
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630583",
				"1630583",
				"880449736291647488",
				"阿尔达马",
				"1901000000501300",
				"auto",
				[1701e4, 1701e4],
				[1701e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630590",
				"1630590",
				"981590757498421248",
				"小皮蓬",
				"1901000000501313",
				"auto",
				[246e4, 279e4],
				[246e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630591",
				"1630591",
				"880449709552959488",
				"萨格斯",
				"1901000000501279",
				"auto",
				[
					324e5,
					296e5,
					268e5,
					267e5
				],
				[
					324e5,
					296e5,
					268e5,
					267e5
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630592",
				"1630592",
				"1125706722682339328",
				"威尔逊",
				"1901000000501284",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1630595",
				"1630595",
				"880449725529063424",
				"坎宁安",
				"1901000000501290",
				"auto",
				[
					5011e4,
					5382e4,
					5753e4,
					6124e4
				],
				[
					5011e4,
					5382e4,
					5753e4,
					6124e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630596",
				"1630596",
				"880449722949566464",
				"莫布利",
				"1901000000501288",
				"auto",
				[
					5011e4,
					5382e4,
					5753e4,
					6124e4
				],
				[
					5011e4,
					5382e4,
					5753e4,
					6124e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630598",
				"1630598",
				"880449732831346688",
				"威金斯",
				"1901000000501284",
				"manual",
				[
					903e4,
					817e4,
					817e4
				],
				[
					903e4,
					817e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1630619",
				"1630619",
				"1421390967713300480",
				"穆萨-西塞",
				"1901000000501300",
				"auto",
				[219e4, 257e4],
				[219e4, 257e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1630631",
				"1630631",
				"880449741018628096",
				"阿尔瓦拉多",
				"1901000000501273",
				"auto",
				[
					444e4,
					479e4,
					515e4
				],
				[
					444e4,
					479e4,
					515e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630643",
				"1630643",
				"880449702191955968",
				"杰-胡夫",
				"1901000000501292",
				"manual",
				[267e4, 301e4],
				[267e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630658",
				"1630658",
				"1159075891649708032",
				"卡斯尔顿",
				"1901000000501279",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1630692",
				"1630692",
				"880449702011600896",
				"古德温",
				"1901000000501327",
				"auto",
				[
					586e4,
					633e4,
					68e5
				],
				[
					586e4,
					633e4,
					68e5
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1630695",
				"1630695",
				"892800728622432256",
				"波特",
				"1901000000501325",
				"auto",
				[28e5],
				[28e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1630696",
				"1630696",
				"892800729557762048",
				"史密斯",
				"1901000000501267",
				"auto",
				[258e4, 293e4],
				[258e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1630700",
				"1630700",
				"981182998772711424",
				"丹尼尔斯",
				"1901000000501284",
				"auto",
				[
					25e6,
					25e6,
					25e6,
					25e6
				],
				[
					25e6,
					25e6,
					25e6,
					25e6
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1630702",
				"1630702",
				"981222238915133440",
				"哈迪",
				"1901000000501323",
				"auto",
				[6e6, 6e6],
				[6e6, 0],
				["NONE", "TEAM_OPTION"],
				null
			],
			[
				"nba:1630703",
				"1630703",
				"1125706736548708352",
				"亨德森",
				"1901000000501325",
				"auto",
				[1359e4],
				[0],
				["TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1631094",
				"1631094",
				"981163889607573504",
				"班凯罗",
				"1901000000501279",
				"auto",
				[
					4124e4,
					4454e4,
					4784e4,
					5114e4,
					5444e4
				],
				[
					4124e4,
					4454e4,
					4784e4,
					5114e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631095",
				"1631095",
				"981155285236187136",
				"史密斯",
				"1901000000501311",
				"auto",
				[
					2364e4,
					2175e4,
					2364e4,
					2553e4,
					2743e4
				],
				[
					2364e4,
					2175e4,
					2364e4,
					2553e4,
					2743e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631096",
				"1631096",
				"981162104058806272",
				"霍姆格伦",
				"1901000000501329",
				"auto",
				[
					4124e4,
					4454e4,
					4784e4,
					5114e4,
					5444e4
				],
				[
					4124e4,
					4454e4,
					4784e4,
					5114e4,
					5444e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631097",
				"1631097",
				"981187035370881024",
				"马瑟林",
				"1901000000501296",
				"manual",
				[78e5, 82e5],
				[78e5, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:1631101",
				"1631101",
				"981179159764008960",
				"夏普",
				"1901000000501325",
				"auto",
				[
					2009e4,
					217e5,
					233e5,
					2491e4
				],
				[
					2009e4,
					217e5,
					233e5,
					2491e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631106",
				"1631106",
				"981198609640849408",
				"伊森",
				"1901000000501311",
				"auto",
				[
					1405e4,
					1512e4,
					163e5,
					1743e4,
					1855e4
				],
				[
					1405e4,
					1512e4,
					163e5,
					1743e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631107",
				"1631107",
				"981199883614552064",
				"约维奇",
				"1901000000501267",
				"auto",
				[
					162e5,
					149e5,
					151e5,
					162e5
				],
				[
					162e5,
					149e5,
					151e5,
					162e5
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631108",
				"1631108",
				"981255821646102528",
				"克里斯蒂",
				"1901000000501300",
				"auto",
				[829e4, 886e4],
				[829e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1631109",
				"1631109",
				"981189850168295424",
				"威廉姆斯",
				"1901000000501327",
				"auto",
				[
					1173e4,
					1267e4,
					136e5
				],
				[
					1173e4,
					1267e4,
					136e5
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1631110",
				"1631110",
				"981199273376874496",
				"索汉",
				"1901000000501325",
				"auto",
				[263e4],
				[263e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631114",
				"1631114",
				"981254044985065472",
				"威廉姆斯",
				"1901000000501329",
				"manual",
				[
					4124e4,
					4454e4,
					4784e4,
					7034e4,
					7519e4
				],
				[
					4124e4,
					4454e4,
					4784e4,
					7034e4,
					7519e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631117",
				"1631117",
				"981217376362037248",
				"凯斯勒",
				"1901000000501323",
				"manual",
				[
					3011e4,
					3161e4,
					3312e4,
					3463e4
				],
				[
					3011e4,
					3161e4,
					3312e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1631119",
				"1631119",
				"981256494471184384",
				"威廉姆斯",
				"1901000000501329",
				"manual",
				[777e4, 777e4],
				[777e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1631124",
				"1631124",
				"1124003189079670784",
				"斯特劳瑟",
				"1901000000501301",
				"auto",
				[483e4],
				[483e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631126",
				"1631126",
				"1387461656493162496",
				"乐福",
				"1901000000501281",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1631127",
				"1631127",
				"1256928479014813696",
				"英格拉姆",
				"1901000000501320",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				null
			],
			[
				"nba:1631133",
				"1631133",
				"981574387482230784",
				"沃克",
				"1901000000501281",
				"auto",
				[258e4],
				[258e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631157",
				"1631157",
				"981588435095519232",
				"罗林斯",
				"1901000000501294",
				"manual",
				[4e6, 4e6],
				[4e6, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:1631159",
				"1631159",
				"1125706732366987264",
				"米勒",
				"1901000000501286",
				"auto",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631165",
				"1631165",
				"981258489068257280",
				"埃利斯",
				"1901000000501336",
				"auto",
				[9e6, 9e6],
				[9e6, 9e6],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1631169",
				"1631169",
				"981257166994276352",
				"米诺特",
				"1901000000501336",
				"auto",
				[45e5, 45e5],
				[45e5, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1631170",
				"1631170",
				"1121477045176500224",
				"哈克斯",
				"1901000000501294",
				"manual",
				[594e4],
				[594e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631172",
				"1631172",
				"981188161621196800",
				"吉昂",
				"1901000000501294",
				"auto",
				[
					575e4,
					575e4,
					575e4
				],
				[
					575e4,
					575e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631199",
				"1631199",
				"981611668448477184",
				"小罗恩-哈珀",
				"1901000000501263",
				"auto",
				[
					315e4,
					331e4,
					347e4,
					378e4
				],
				[
					315e4,
					331e4,
					347e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631200",
				"1631200",
				"1121477692571516928",
				"默里",
				"1901000000501313",
				"manual",
				[532e4],
				[532e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631204",
				"1631204",
				"1124000936872640512",
				"萨瑟",
				"1901000000501300",
				"auto",
				[52e5],
				[52e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631207",
				"1631207",
				"981250938406699008",
				"特里",
				"1901000000501331",
				"manual",
				[263e4],
				[263e4],
				["NONE"],
				null
			],
			[
				"nba:1631212",
				"1631212",
				"981263559956627456",
				"沃特森",
				"1901000000501288",
				"auto",
				[
					2047e4,
					2149e4,
					2251e4,
					2353e4
				],
				[
					2047e4,
					2149e4,
					2251e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631215",
				"1631215",
				"981252718343487488",
				"哈利法-迪奥普",
				"1901000000501288",
				"manual",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1631217",
				"1631217",
				"981589082469564416",
				"迪亚巴特",
				"1901000000501334",
				"auto",
				[246e4],
				[246e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631218",
				"1631218",
				"1125706745130254336",
				"戴维斯",
				"1901000000501298",
				"auto",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631221",
				"1631221",
				"990965014699442176",
				"吉莱斯皮",
				"1901000000501327",
				"manual",
				[
					1071e4,
					1157e4,
					1243e4,
					1329e4
				],
				[
					1071e4,
					1157e4,
					1243e4,
					1329e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1631222",
				"1631222",
				"981250258845564928",
				"拉拉维亚",
				"1901000000501323",
				"auto",
				[6e6],
				[6e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631230",
				"1631230",
				"981265363272466432",
				"巴洛",
				"1901000000501281",
				"auto",
				[342e4],
				[342e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631243",
				"1631243",
				"1125706715786903552",
				"古耶",
				"1901000000501284",
				"manual",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631245",
				"1631245",
				"1019553566286675968",
				"杰克逊",
				"1901000000501292",
				"auto",
				[258e4, 293e4],
				[258e4, 293e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1631248",
				"1631248",
				"1251529022051975168",
				"沙伊尔曼",
				"1901000000501263",
				"manual",
				[274e4, 495e4],
				[274e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1631250",
				"1631250",
				"1159075880736129024",
				"皮特-南斯",
				"1901000000501294",
				"auto",
				[254e4, 276e4],
				[254e4, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1631255",
				"1631255",
				"989866340443488256",
				"马特科维奇",
				"1901000000501296",
				"auto",
				[23e5],
				[23e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1631260",
				"1631260",
				"990970548185989120",
				"格林",
				"1901000000501294",
				"auto",
				[
					1004e4,
					1085e4,
					1165e4,
					1246e4
				],
				[
					1004e4,
					1085e4,
					1165e4,
					1246e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1631288",
				"1631288",
				"998525741144473600",
				"卡因",
				"1901000000501279",
				"manual",
				[258e4],
				[258e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631321",
				"1631321",
				"1125706742693363712",
				"西索科",
				"1901000000501325",
				"auto",
				[25e5],
				[25e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631323",
				"1631323",
				"998527687196672000",
				"冯泰奇奥",
				"1901000000501267",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1631342",
				"1631342",
				"1018312348626059264",
				"普劳登",
				"1901000000501321",
				"manual",
				[245e4, 266e4],
				[245e4, 266e4],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1641705",
				"1641705",
				"996105644471746560",
				"文班亚马",
				"1901000000501317",
				"auto",
				[
					1687e4,
					435e5,
					4698e4,
					5046e4,
					5394e4,
					5742e4
				],
				[
					1687e4,
					435e5,
					4698e4,
					5046e4,
					5394e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				null
			],
			[
				"nba:1641706",
				"1641706",
				"1121456731356921856",
				"米勒",
				"1901000000501334",
				"auto",
				[151e5, 378e5],
				[151e5, 378e5],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1641707",
				"1641707",
				"1121465433682083840",
				"亨德里克斯",
				"1901000000501313",
				"auto",
				[781e4],
				[781e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1641708",
				"1641708",
				"1121459960765480960",
				"汤普森",
				"1901000000501311",
				"auto",
				[
					1226e4,
					3586e4,
					3873e4,
					416e5,
					4447e4,
					4734e4
				],
				[
					1226e4,
					3586e4,
					3873e4,
					416e5,
					4447e4,
					4734e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1641709",
				"1641709",
				"1121463188244660224",
				"汤普森",
				"1901000000501290",
				"auto",
				[
					1112e4,
					2672e4,
					2886e4,
					31e6,
					3314e4,
					3528e4
				],
				[
					1112e4,
					2672e4,
					2886e4,
					31e6,
					3314e4,
					3528e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1641710",
				"1641710",
				"1121464599145611264",
				"布莱克",
				"1901000000501279",
				"auto",
				[1011e4],
				[1011e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641711",
				"1641711",
				"1121468653783482368",
				"迪克",
				"1901000000501333",
				"manual",
				[713e4],
				[713e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641712",
				"1641712",
				"1125706735911174144",
				"吕佩尔",
				"1901000000501281",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641713",
				"1641713",
				"1125706738532614144",
				"杰克逊二世",
				"1901000000501313",
				"auto",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1641715",
				"1641715",
				"1121463824277307392",
				"惠特摩尔",
				"1901000000501301",
				"manual",
				[546e4],
				[546e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641716",
				"1641716",
				"1121462235017773056",
				"沃克",
				"1901000000501292",
				"auto",
				[848e4],
				[848e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641717",
				"1641717",
				"1121473306550075392",
				"华莱士",
				"1901000000501329",
				"auto",
				[742e4],
				[742e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641718",
				"1641718",
				"1121476539515404288",
				"乔治",
				"1901000000501320",
				"auto",
				[
					656e4,
					2716e4,
					2933e4,
					315e5,
					3367e4,
					3584e4
				],
				[
					656e4,
					2716e4,
					2933e4,
					315e5,
					3367e4,
					3584e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1641722",
				"1641722",
				"1121474901757132800",
				"霍金斯",
				"1901000000501313",
				"auto",
				[702e4],
				[0],
				["TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641723",
				"1641723",
				"1121473929072869376",
				"巴夫金",
				"1901000000501296",
				"auto",
				[69e5],
				[0],
				["TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641724",
				"1641724",
				"1121481034345480192",
				"霍华德",
				"1901000000501300",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1641725",
				"1641725",
				"1260620024356274176",
				"特雷-亚历山大",
				"1901000000501320",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641726",
				"1641726",
				"1121466480366452736",
				"莱夫利二世",
				"1901000000501300",
				"auto",
				[724e4],
				[724e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641729",
				"1641729",
				"1121482436916543488",
				"森萨博",
				"1901000000501320",
				"manual",
				[486e4],
				[0],
				["TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641730",
				"1641730",
				"1121484272348168192",
				"克劳尼",
				"1901000000501336",
				"manual",
				[541e4],
				[541e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641731",
				"1641731",
				"1121469754750533632",
				"库利巴利",
				"1901000000501283",
				"auto",
				[924e4],
				[924e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641737",
				"1641737",
				"1256917879580786688",
				"博纳",
				"1901000000501281",
				"auto",
				[23e5, 249e4],
				[0, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1641738",
				"1641738",
				"1124004615193362432",
				"布朗",
				"1901000000501292",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641739",
				"1641739",
				"1125706748020129792",
				"卡马拉",
				"1901000000501325",
				"auto",
				[
					1808e4,
					1953e4,
					2097e4,
					2242e4
				],
				[
					1808e4,
					1953e4,
					2097e4,
					2242e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1641740",
				"1641740",
				"1125706732564119552",
				"克拉克",
				"1901000000501315",
				"auto",
				[
					309e4,
					333e4,
					358e4
				],
				[
					309e4,
					333e4,
					358e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:1641744",
				"1641744",
				"1251135627013914624",
				"伊迪",
				"1901000000501313",
				"manual",
				[633e4, 807e4],
				[633e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641747",
				"1641747",
				"1251523623370358784",
				"霍姆斯二世",
				"1901000000501301",
				"auto",
				[337e4, 555e4],
				[337e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641748",
				"1641748",
				"1125706731259691008",
				"杰克逊",
				"1901000000501298",
				"manual",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1641750",
				"1641750",
				"1387401492251541504",
				"卡尔克布伦纳",
				"1901000000501334",
				"auto",
				[
					241e4,
					253e4,
					274e4
				],
				[
					241e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1641757",
				"1641757",
				"1125706747349041152",
				"米勒",
				"1901000000501333",
				"manual",
				[
					53e5,
					5e6,
					5e6
				],
				[
					53e5,
					5e6,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1641759",
				"1641759",
				"1519688645034901504",
				"米切尔",
				"1901000000501263",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641763",
				"1641763",
				"1125706726490767360",
				"菲利普斯",
				"1901000000501311",
				"manual",
				[241e4],
				[0],
				["TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1641764",
				"1641764",
				"1121479388039217152",
				"波杰姆斯基",
				"1901000000501331",
				"manual",
				[568e4],
				[568e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641765",
				"1641765",
				"1121479947538399232",
				"普罗斯珀",
				"1901000000501313",
				"auto",
				[526e4],
				[526e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641767",
				"1641767",
				"1124002119582482432",
				"谢泼德",
				"1901000000501292",
				"auto",
				[503e4],
				[503e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641771",
				"1641771",
				"1125706750041784320",
				"斯劳森",
				"1901000000501292",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641772",
				"1641772",
				"1288827396165730304",
				"内匡-汤姆林",
				"1901000000501288",
				"manual",
				[241e4],
				[241e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641774",
				"1641774",
				"1125706713924632576",
				"武克切维奇",
				"1901000000501283",
				"auto",
				[3e6, 3e6],
				[3e6, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1641775",
				"1641775",
				"1125706723592503296",
				"沃尔什",
				"1901000000501263",
				"auto",
				[
					241e4,
					5e6,
					525e4,
					55e5
				],
				[
					241e4,
					5e6,
					525e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1641780",
				"1641780",
				"1387467617207320576",
				"布鲁姆",
				"1901000000501333",
				"auto",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1641783",
				"1641783",
				"1251516573093462016",
				"达席尔瓦",
				"1901000000501279",
				"auto",
				[399e4, 614e4],
				[399e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641794",
				"1641794",
				"1256925304807489536",
				"琼斯",
				"1901000000501281",
				"auto",
				[288e4, 52e5],
				[288e4, 52e5],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1641796",
				"1641796",
				"1256937675525455872",
				"拉尔松",
				"1901000000501267",
				"manual",
				[23e5],
				[23e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1641824",
				"1641824",
				"1256934773692039168",
				"布泽利斯",
				"1901000000501286",
				"auto",
				[572e4, 758e4],
				[572e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641842",
				"1641842",
				"1208175918002995200",
				"霍兰德",
				"1901000000501290",
				"auto",
				[907e4, 1149e4],
				[907e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641844",
				"1641844",
				"1125706739094650880",
				"比贝罗维奇",
				"1901000000501300",
				"auto",
				[3e6, 3e6],
				[3e6, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1641854",
				"1641854",
				"1159075880694185984",
				"波特",
				"1901000000501288",
				"auto",
				[241e4],
				[241e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1641989",
				"1641989",
				"1294974868621623296",
				"哈克莱斯",
				"1901000000501290",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1641998",
				"1641998",
				"1161592009413099520",
				"杰米森",
				"1901000000501298",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642066",
				"1642066",
				"1398469899268915200",
				"加德纳",
				"1901000000501267",
				"auto",
				[258e4, 253e4],
				[258e4, 253e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1642258",
				"1642258",
				"1250881433120014336",
				"里萨谢",
				"1901000000501300",
				"auto",
				[1383e4, 1743e4],
				[1383e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642259",
				"1642259",
				"1250850600854224896",
				"萨尔",
				"1901000000501283",
				"auto",
				[1237e4, 1561e4],
				[1237e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642260",
				"1642260",
				"1251129867693457408",
				"托皮奇",
				"1901000000501329",
				"auto",
				[543e4, 748e4],
				[543e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642261",
				"1642261",
				"1251116707909468160",
				"克内克特",
				"1901000000501323",
				"auto",
				[42e5, 645e4],
				[42e5, 645e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1642262",
				"1642262",
				"1251126473599746048",
				"威廉姆斯",
				"1901000000501315",
				"auto",
				[602e4, 767e4],
				[602e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642263",
				"1642263",
				"1251113987286761472",
				"谢泼德",
				"1901000000501311",
				"auto",
				[1111e4, 1404e4],
				[1111e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642264",
				"1642264",
				"1251112446433689600",
				"卡斯尔",
				"1901000000501317",
				"auto",
				[1002e4, 1267e4],
				[1002e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642265",
				"1642265",
				"1251131431506149376",
				"迪林厄姆",
				"1901000000501286",
				"auto",
				[689e4, 876e4],
				[689e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642266",
				"1642266",
				"1251132791328866304",
				"沃尔特",
				"1901000000501298",
				"auto",
				[381e4, 587e4],
				[381e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642267",
				"1642267",
				"1251525952307986432",
				"卡林顿",
				"1901000000501283",
				"manual",
				[49e5, 726e4],
				[49e5, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642268",
				"1642268",
				"1251520372566654976",
				"科利尔",
				"1901000000501320",
				"auto",
				[276e4, 499e4],
				[0, 0],
				["TEAM_OPTION", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642269",
				"1642269",
				"1251128320662175744",
				"卡特",
				"1901000000501263",
				"auto",
				[516e4, 737e4],
				[516e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642270",
				"1642270",
				"1251110432593149952",
				"克林根",
				"1901000000501325",
				"auto",
				[752e4, 955e4],
				[0, 0],
				["TEAM_OPTION", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642271",
				"1642271",
				"1251526459097350144",
				"菲利波夫斯基",
				"1901000000501320",
				"auto",
				[3e6, 3e6],
				[3e6, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642272",
				"1642272",
				"1251517341443817472",
				"麦凯恩",
				"1901000000501329",
				"auto",
				[442e4, 678e4],
				[442e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642273",
				"1642273",
				"1251522662614695936",
				"乔治",
				"1901000000501283",
				"auto",
				[311e4, 544e4],
				[311e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642274",
				"1642274",
				"1251521356911083520",
				"米西",
				"1901000000501296",
				"auto",
				[351e4, 56e5],
				[0, 0],
				["TEAM_OPTION", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642275",
				"1642275",
				"1251119611194114048",
				"萨隆",
				"1901000000501334",
				"auto",
				[
					824e4,
					1045e4,
					104e5
				],
				[
					824e4,
					1045e4,
					104e5
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1642276",
				"1642276",
				"1251519382673162240",
				"韦尔",
				"1901000000501294",
				"auto",
				[465e4, 785e4],
				[465e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642277",
				"1642277",
				"1251524986116505600",
				"弗菲",
				"1901000000501292",
				"manual",
				[23e5, 249e4],
				[23e5, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1642278",
				"1642278",
				"1251524510184636416",
				"科莱克",
				"1901000000501273",
				"auto",
				[23e5, 249e4],
				[23e5, 249e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1642281",
				"1642281",
				"1251525534630805504",
				"泰森",
				"1901000000501288",
				"auto",
				[366e4, 564e4],
				[366e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642284",
				"1642284",
				"1519326323485442048",
				"卡拉班",
				"1901000000501321",
				"auto",
				[
					295e4,
					31e5,
					324e4,
					585e4
				],
				[
					295e4,
					31e5,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1642285",
				"1642285",
				"1256922427552694272",
				"斯潘塞",
				"1901000000501313",
				"manual",
				[
					241e4,
					262e4,
					283e4
				],
				[
					241e4,
					262e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642345",
				"1642345",
				"1256936738731851776",
				"伊戈达罗",
				"1901000000501327",
				"auto",
				[23e5, 249e4],
				[23e5, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1642346",
				"1642346",
				"1253387681262469120",
				"邓恩",
				"1901000000501327",
				"auto",
				[278e4, 503e4],
				[278e4, 503e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1642347",
				"1642347",
				"1256917053810409472",
				"谢德",
				"1901000000501298",
				"auto",
				[23e5],
				[23e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642348",
				"1642348",
				"1256933489417125888",
				"爱德华兹",
				"1901000000501281",
				"auto",
				[241e4, 262e4],
				[241e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642349",
				"1642349",
				"1253399051768954880",
				"米切尔",
				"1901000000501329",
				"auto",
				[285e4, 285e4],
				[285e4, 285e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1642353",
				"1642353",
				"1256921782045114368",
				"克里斯蒂",
				"1901000000501333",
				"auto",
				[23e5, 249e4],
				[23e5, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1642354",
				"1642354",
				"1253401612521570304",
				"KJ-辛普森",
				"1901000000501301",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642355",
				"1642355",
				"1239900111828418560",
				"布朗尼",
				"1901000000501323",
				"auto",
				[23e5, 249e4],
				[23e5, 249e4],
				["NONE", "NONE"],
				"RFA"
			],
			[
				"nba:1642357",
				"1642357",
				"1265278916050812928",
				"琼斯-加西亚",
				"1901000000501317",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642358",
				"1642358",
				"1253405932424003584",
				"AJ-约翰逊",
				"1901000000501296",
				"auto",
				[324e4, 549e4],
				[324e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642359",
				"1642359",
				"1251528042300309504",
				"达迪耶",
				"1901000000501273",
				"manual",
				[298e4, 537e4],
				[298e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642363",
				"1642363",
				"1387399026189533184",
				"克利福德",
				"1901000000501321",
				"manual",
				[
					326e4,
					342e4,
					598e4
				],
				[
					326e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642364",
				"1642364",
				"1388173470487019520",
				"沃特金斯",
				"1901000000501283",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642366",
				"1642366",
				"1256938436741300224",
				"波斯特",
				"1901000000501313",
				"auto",
				[
					9e6,
					855e4,
					855e4
				],
				[
					9e6,
					855e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642367",
				"1642367",
				"1253408042364436480",
				"莫博",
				"1901000000501321",
				"manual",
				[23e5],
				[23e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642377",
				"1642377",
				"1256933021890641920",
				"韦尔斯",
				"1901000000501313",
				"manual",
				[23e5, 249e4],
				[0, 0],
				["NONE", "TEAM_OPTION"],
				"UFA"
			],
			[
				"nba:1642382",
				"1642382",
				"1256916005481873408",
				"卡尔森",
				"1901000000501325",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1642383",
				"1642383",
				"1387396336575315968",
				"克莱顿",
				"1901000000501313",
				"auto",
				[
					419e4,
					439e4,
					675e4
				],
				[
					419e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642384",
				"1642384",
				"1256931399512883200",
				"克劳福德",
				"1901000000501311",
				"auto",
				[
					245e4,
					266e4,
					289e4,
					327e4
				],
				[
					245e4,
					266e4,
					289e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642389",
				"1642389",
				"1256941537263091712",
				"普林",
				"1901000000501315",
				"auto",
				[16e4],
				[16e4],
				["NONE"],
				null
			],
			[
				"nba:1642391",
				"1642391",
				"1519688636025536512",
				"翁延索",
				"1901000000501290",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642394",
				"1642394",
				"1519688708645715968",
				"米勒",
				"1901000000501333",
				"manual",
				[
					171e4,
					229e4,
					269e4,
					292e4
				],
				[
					171e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1642396",
				"1642396",
				"1256921112839716864",
				"欣森",
				"1901000000501320",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642400",
				"1642400",
				"1288826108652814336",
				"特里斯坦-埃纳鲁纳",
				"1901000000501288",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642402",
				"1642402",
				"1256927977795485696",
				"弗里曼",
				"1901000000501315",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642403",
				"1642403",
				"1256929271528554496",
				"琼斯",
				"1901000000501290",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642404",
				"1642404",
				"1387460786858754048",
				"兰尼尔",
				"1901000000501290",
				"auto",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642419",
				"1642419",
				"1292079470781399040",
				"贾米森-巴特尔",
				"1901000000501298",
				"auto",
				[23e5],
				[23e5],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642434",
				"1642434",
				"1268825893883609088",
				"米尼克斯",
				"1901000000501288",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642449",
				"1642449",
				"1290953203197673472",
				"托鲁-史密斯三世",
				"1901000000501290",
				"manual",
				[241e4],
				[241e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642450",
				"1642450",
				"1256924467355975680",
				"詹金斯",
				"1901000000501290",
				"auto",
				[4e6],
				[4e6],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642461",
				"1642461",
				"1268825475329818624",
				"斯宾塞-琼斯",
				"1901000000501301",
				"auto",
				[6e6, 575e4],
				[6e6, 575e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:1642504",
				"1642504",
				"1290330612430798848",
				"瑞安",
				"1901000000501294",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642843",
				"1642843",
				"1253377195393417216",
				"弗拉格",
				"1901000000501300",
				"auto",
				[
					1452e4,
					1521e4,
					1918e4
				],
				[
					1452e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642844",
				"1642844",
				"1311012172708446208",
				"哈珀",
				"1901000000501317",
				"auto",
				[
					1299e4,
					1361e4,
					1717e4
				],
				[
					1299e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1642845",
				"1642845",
				"1315727165886562304",
				"埃奇库姆",
				"1901000000501281",
				"auto",
				[
					1166e4,
					1222e4,
					1545e4
				],
				[
					1166e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642846",
				"1642846",
				"1311010942787518464",
				"贝利",
				"1901000000501320",
				"auto",
				[
					952e4,
					998e4,
					1264e4
				],
				[
					952e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642847",
				"1642847",
				"1387400519462420480",
				"费尔斯",
				"1901000000501296",
				"auto",
				[
					79e5,
					827e4,
					1051e4
				],
				[
					79e5,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642848",
				"1642848",
				"1387717564695576576",
				"约翰逊",
				"1901000000501283",
				"auto",
				[
					865e4,
					906e4,
					1149e4
				],
				[
					865e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642849",
				"1642849",
				"1387395220735262720",
				"特拉奥雷",
				"1901000000501336",
				"auto",
				[
					4e6,
					419e4,
					646e4
				],
				[
					4e6,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642850",
				"1642850",
				"1387388116574142464",
				"索伯",
				"1901000000501329",
				"auto",
				[
					489e4,
					512e4,
					785e4
				],
				[
					489e4,
					512e4,
					785e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"RFA"
			],
			[
				"nba:1642851",
				"1642851",
				"1387399913876226048",
				"克尼普尔",
				"1901000000501334",
				"manual",
				[
					1052e4,
					1102e4,
					1394e4
				],
				[
					1052e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642852",
				"1642852",
				"1387382386311823360",
				"奎因",
				"1901000000501296",
				"manual",
				[
					542e4,
					567e4,
					811e4
				],
				[
					542e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642853",
				"1642853",
				"1387399930783465472",
				"弗莱明",
				"1901000000501327",
				"auto",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642854",
				"1642854",
				"1387390239198150656",
				"纽厄尔",
				"1901000000501284",
				"auto",
				[
					34e5,
					356e4,
					604e4
				],
				[
					34e5,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642855",
				"1642855",
				"1387401658211762176",
				"埃森格",
				"1901000000501286",
				"auto",
				[
					57e5,
					597e4,
					823e4
				],
				[
					57e5,
					597e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642856",
				"1642856",
				"1313572482661220352",
				"杰明",
				"1901000000501336",
				"auto",
				[
					723e4,
					758e4,
					964e4
				],
				[
					723e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642857",
				"1642857",
				"1387402793907650560",
				"亚库契奥尼斯",
				"1901000000501294",
				"manual",
				[
					384e4,
					402e4,
					621e4
				],
				[
					384e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642859",
				"1642859",
				"1387398133570338816",
				"理查德森",
				"1901000000501279",
				"auto",
				[
					313e4,
					328e4,
					591e4
				],
				[
					313e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642860",
				"1642860",
				"1387397161485860864",
				"莱利",
				"1901000000501283",
				"auto",
				[
					369e4,
					386e4,
					616e4
				],
				[
					369e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642862",
				"1642862",
				"1387391114775887872",
				"麦克尼利",
				"1901000000501334",
				"auto",
				[
					29e5,
					304e4,
					549e4
				],
				[
					29e5,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642863",
				"1642863",
				"1387401047596597248",
				"马卢阿奇",
				"1901000000501327",
				"manual",
				[
					632e4,
					662e4,
					844e4
				],
				[
					632e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642864",
				"1642864",
				"1387394970985431040",
				"冈萨雷斯",
				"1901000000501263",
				"auto",
				[
					292e4,
					306e4,
					553e4
				],
				[
					292e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642865",
				"1642865",
				"1519326309480660992",
				"伦德伯格",
				"1901000000501331",
				"manual",
				[
					61e5,
					64e5,
					671e4,
					89e5
				],
				[
					61e5,
					64e5,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642866",
				"1642866",
				"1387404373033746432",
				"贝兰热",
				"1901000000501315",
				"manual",
				[
					441e4,
					462e4,
					71e5
				],
				[
					441e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642867",
				"1642867",
				"1387404372899528704",
				"博伊尔斯",
				"1901000000501298",
				"auto",
				[
					665e4,
					697e4,
					887e4
				],
				[
					665e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642868",
				"1642868",
				"1387402314096050176",
				"布莱恩特",
				"1901000000501317",
				"auto",
				[
					515e4,
					539e4,
					798e4
				],
				[
					515e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1642869",
				"1642869",
				"1387402195170754560",
				"庞达",
				"1901000000501279",
				"manual",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642873",
				"1642873",
				"1388172470422339584",
				"威廉姆斯",
				"1901000000501263",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642874",
				"1642874",
				"1387389095856046080",
				"沃尔夫",
				"1901000000501336",
				"auto",
				[
					303e4,
					308e4,
					556e4
				],
				[
					303e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642875",
				"1642875",
				"1387400653071974400",
				"雷诺",
				"1901000000501321",
				"auto",
				[215e4, 253e4],
				[215e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642876",
				"1642876",
				"1387459048529461248",
				"蒂耶罗",
				"1901000000501323",
				"manual",
				[215e4, 253e4],
				[215e4, 0],
				["NONE", "TEAM_OPTION"],
				"RFA"
			],
			[
				"nba:1642877",
				"1642877",
				"1388170617726959616",
				"皮维",
				"1901000000501313",
				"auto",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642878",
				"1642878",
				"1387458322407358464",
				"普罗克特",
				"1901000000501288",
				"auto",
				[
					215e4,
					253e4,
					274e4
				],
				[
					215e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642879",
				"1642879",
				"1387404396127584256",
				"萨拉夫",
				"1901000000501336",
				"auto",
				[
					303e4,
					317e4,
					572e4
				],
				[
					303e4,
					0,
					572e4
				],
				[
					"NONE",
					"TEAM_OPTION",
					"NONE"
				],
				"RFA"
			],
			[
				"nba:1642880",
				"1642880",
				"1388166730571841536",
				"琼斯",
				"1901000000501294",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642881",
				"1642881",
				"1387459892230488064",
				"马尔科维奇",
				"1901000000501294",
				"auto",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642883",
				"1642883",
				"1387466570212573184",
				"詹姆斯",
				"1901000000501334",
				"auto",
				[
					241e4,
					253e4,
					274e4
				],
				[
					241e4,
					253e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642889",
				"1642889",
				"1519326249481142272",
				"法伊隆",
				"1901000000501281",
				"manual",
				[
					36e5,
					378e4,
					396e4,
					651e4
				],
				[
					36e5,
					378e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642892",
				"1642892",
				"1519326284331614208",
				"斯特茨",
				"1901000000501329",
				"manual",
				[
					472e4,
					495e4,
					519e4,
					796e4
				],
				[
					472e4,
					495e4,
					519e4,
					796e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				"RFA"
			],
			[
				"nba:1642905",
				"1642905",
				"1128046659712843776",
				"杨瀚森",
				"1901000000501325",
				"auto",
				[
					464e4,
					486e4,
					746e4
				],
				[
					464e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642907",
				"1642907",
				"1387387062495215616",
				"考沃德",
				"1901000000501313",
				"auto",
				[
					6e6,
					629e4,
					834e4
				],
				[
					6e6,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642910",
				"1642910",
				"1387462611041255424",
				"汤杰",
				"1901000000501325",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:1642911",
				"1642911",
				"1387464558502739968",
				"罗科",
				"1901000000501315",
				"auto",
				[9e4],
				[9e4],
				["NONE"],
				null
			],
			[
				"nba:1642912",
				"1642912",
				"1519688666568458240",
				"埃文斯",
				"1901000000501315",
				"auto",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1642918",
				"1642918",
				"1388168767766265856",
				"马丁",
				"1901000000501298",
				"auto",
				[219e4, 257e4],
				[219e4, 0],
				["NONE", "PLAYER_OPTION"],
				"RFA"
			],
			[
				"nba:1642920",
				"1642920",
				"1388168837274271744",
				"桑德斯",
				"1901000000501333",
				"auto",
				[
					262e4,
					275e4,
					288e4,
					302e4
				],
				[
					262e4,
					275e4,
					288e4,
					302e4
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"NONE"
				],
				null
			],
			[
				"nba:1642923",
				"1642923",
				"1519688672918634496",
				"奥韦",
				"1901000000501329",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642926",
				"1642926",
				"1389863207807483904",
				"贝茨",
				"1901000000501320",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1642928",
				"1642928",
				"1390316209458642944",
				"卡德威尔",
				"1901000000501321",
				"manual",
				[64e4],
				[64e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642948",
				"1642948",
				"1387472310327312384",
				"内姆布哈德",
				"1901000000501334",
				"auto",
				[215e4],
				[215e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1642949",
				"1642949",
				"1387457807355215872",
				"尼德豪泽",
				"1901000000501333",
				"auto",
				[
					288e4,
					302e4,
					545e4
				],
				[
					288e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642959",
				"1642959",
				"1422976406278635520",
				"克里斯-扬布拉德",
				"1901000000501325",
				"auto",
				[15e4, 15e4],
				[15e4, 15e4],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1642962",
				"1642962",
				"1387456651681857536",
				"鲍威尔",
				"1901000000501336",
				"auto",
				[
					537e4,
					371e4,
					61e5
				],
				[
					537e4,
					0,
					0
				],
				[
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1642964",
				"1642964",
				"1388173314886729728",
				"巴恩希泽",
				"1901000000501329",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643024",
				"1643024",
				"1398243442718408704",
				"马农",
				"1901000000501323",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643047",
				"1643047",
				"1390678597630427136",
				"亨特利",
				"1901000000501327",
				"auto",
				[64e4],
				[64e4],
				["NONE"],
				"RFA"
			],
			[
				"nba:1643052",
				"1643052",
				"1421436246701375488",
				"查尼-约翰逊",
				"1901000000501336",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643257",
				"1643257",
				"1478738868676067328",
				"Jayson Kent",
				"1901000000501325",
				"manual",
				[15e4, 15e4],
				[15e4, 15e4],
				["NONE", "NONE"],
				null
			],
			[
				"nba:1643407",
				"1643407",
				"1519326228832583680",
				"迪班萨",
				"1901000000501283",
				"auto",
				[
					1475e4,
					1549e4,
					1623e4,
					2046e4
				],
				[
					1475e4,
					1549e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643408",
				"1643408",
				"1519326280938422272",
				"彼得森",
				"1901000000501320",
				"auto",
				[
					132e5,
					1386e4,
					1452e4,
					1832e4
				],
				[
					132e5,
					1386e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643409",
				"1643409",
				"1519326293957541888",
				"布泽尔",
				"1901000000501313",
				"auto",
				[
					1185e4,
					1244e4,
					1303e4,
					1648e4
				],
				[
					1185e4,
					1244e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643410",
				"1643410",
				"1519326263087464448",
				"威尔逊",
				"1901000000501286",
				"manual",
				[
					1068e4,
					1122e4,
					1175e4,
					1487e4
				],
				[
					1068e4,
					1122e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643411",
				"1643411",
				"1519326324290748416",
				"埃卡夫",
				"1901000000501321",
				"manual",
				[
					802e4,
					842e4,
					882e4,
					1121e4
				],
				[
					802e4,
					842e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643412",
				"1643412",
				"1525124440625512448",
				"弗莱明斯",
				"1901000000501284",
				"auto",
				[
					735e4,
					772e4,
					808e4,
					1028e4
				],
				[
					735e4,
					772e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643413",
				"1643413",
				"1519326314866147328",
				"瓦格勒",
				"1901000000501333",
				"auto",
				[
					967e4,
					1016e4,
					1064e4,
					1348e4
				],
				[
					967e4,
					1016e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643414",
				"1643414",
				"1519326252568150016",
				"布朗",
				"1901000000501336",
				"auto",
				[
					879e4,
					923e4,
					967e4,
					1226e4
				],
				[
					879e4,
					923e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643415",
				"1643415",
				"1519326276031086592",
				"伯里斯",
				"1901000000501294",
				"auto",
				[
					642e4,
					674e4,
					706e4,
					9e6
				],
				[
					642e4,
					674e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643416",
				"1643416",
				"1519326254912765952",
				"瑟纳克",
				"1901000000501263",
				"manual",
				[
					299e4,
					314e4,
					329e4,
					593e4
				],
				[
					299e4,
					314e4,
					329e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643417",
				"1643417",
				"1519326276144332800",
				"埃门特",
				"1901000000501294",
				"manual",
				[
					55e5,
					578e4,
					605e4,
					865e4
				],
				[
					55e5,
					578e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643418",
				"1643418",
				"1519326312924184576",
				"卡尔",
				"1901000000501323",
				"auto",
				[
					332e4,
					348e4,
					3648e4,
					638e4
				],
				[
					332e4,
					348e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643419",
				"1643419",
				"1519326233203048448",
				"施泰因巴赫",
				"1901000000501334",
				"auto",
				[
					523e4,
					549e4,
					575e4,
					852e4
				],
				[
					523e4,
					549e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643509",
				"1643509",
				"1519688654484668416",
				"托马斯",
				"1901000000501288",
				"manual",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1643510",
				"1643510",
				"1519326293143846912",
				"洛佩斯",
				"1901000000501313",
				"auto",
				[
					375e4,
					393e4,
					412e4,
					657e4
				],
				[
					375e4,
					393e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643512",
				"1643512",
				"1519326257383211008",
				"格雷夫斯",
				"1901000000501298",
				"auto",
				[
					407e4,
					427e4,
					447e4,
					689e4
				],
				[
					407e4,
					427e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643515",
				"1643515",
				"1519326231902814208",
				"安德森",
				"1901000000501334",
				"auto",
				[
					426e4,
					447e4,
					468e4,
					72e5
				],
				[
					426e4,
					447e4,
					0,
					72e5
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"NONE"
				],
				null
			],
			[
				"nba:1643516",
				"1643516",
				"1519326304690765824",
				"约翰逊",
				"1901000000501300",
				"manual",
				[
					675e4,
					709e4,
					743e4,
					947e4
				],
				[
					675e4,
					709e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643517",
				"1643517",
				"1519326263238459392",
				"斯温",
				"1901000000501286",
				"auto",
				[
					497e4,
					521e4,
					546e4,
					837e4
				],
				[
					497e4,
					521e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643519",
				"1643519",
				"1519326303889653760",
				"昆坦斯",
				"1901000000501317",
				"manual",
				[
					39e5,
					41e5,
					429e4,
					662e4
				],
				[
					39e5,
					41e5,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643520",
				"1643520",
				"1519326318829764608",
				"皮特",
				"1901000000501327",
				"auto",
				[
					293e4,
					307e4,
					322e4,
					5812e4
				],
				[
					293e4,
					307e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643530",
				"1643530",
				"1519326282859413504",
				"马拉",
				"1901000000501329",
				"auto",
				[
					579e4,
					608e4,
					637e4,
					878e4
				],
				[
					579e4,
					608e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643536",
				"1643536",
				"1519326271740313600",
				"奥科里",
				"1901000000501290",
				"auto",
				[
					448e4,
					471e4,
					493e4,
					757e4
				],
				[
					448e4,
					471e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643538",
				"1643538",
				"1519326251699929088",
				"杰弗森",
				"1901000000501336",
				"manual",
				[
					297e4,
					312e4,
					327e4,
					59e5
				],
				[
					297e4,
					312e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643539",
				"1643539",
				"1519688625334255616",
				"韦萨尔",
				"1901000000501284",
				"manual",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1643542",
				"1643542",
				"1519326302140628992",
				"小塔里斯-里德",
				"1901000000501317",
				"auto",
				[
					308e4,
					323e4,
					338e4,
					61e5
				],
				[
					308e4,
					323e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643544",
				"1643544",
				"1519326234369064960",
				"埃吉奥福尔",
				"1901000000501284",
				"manual",
				[
					345e4,
					363e4,
					38e5,
					645e4
				],
				[
					345e4,
					363e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643547",
				"1643547",
				"1519326306934718464",
				"德拉雷亚",
				"1901000000501300",
				"auto",
				[
					318e4,
					334e4,
					35e5,
					631e4
				],
				[
					318e4,
					334e4,
					0,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643548",
				"1643548",
				"1519688639724912640",
				"比洛多",
				"1901000000501336",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643551",
				"1643551",
				"1519688691906248704",
				"吉莱斯皮",
				"1901000000501317",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643552",
				"1643552",
				"1519688656015589376",
				"史密斯",
				"1901000000501292",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643553",
				"1643553",
				"1519688629880881152",
				"康韦尔",
				"1901000000501267",
				"manual",
				[
					136e4,
					229e4,
					269e4
				],
				[
					136e4,
					229e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"RFA"
			],
			[
				"nba:1643555",
				"1643555",
				"1519688690706677760",
				"皮埃尔",
				"1901000000501296",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643558",
				"1643558",
				"1519688648356790272",
				"布拉德利",
				"1901000000501298",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643567",
				"1643567",
				"1519688714710679552",
				"夏普",
				"1901000000501321",
				"auto",
				[
					136e4,
					229e4,
					269e4
				],
				[
					136e4,
					229e4,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				null
			],
			[
				"nba:1643570",
				"1643570",
				"1519688685958725632",
				"桑顿",
				"1901000000501311",
				"auto",
				[
					136e4,
					229e4,
					269e4,
					292e4
				],
				[
					136e4,
					229e4,
					269e4,
					0
				],
				[
					"NONE",
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:1643576",
				"1643576",
				"1519688693407809536",
				"布朗",
				"1901000000501317",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643588",
				"1643588",
				"1519688695303634944",
				"拉瓦尔",
				"1901000000501300",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643590",
				"1643590",
				"1519688631613128704",
				"奥克帕拉",
				"1901000000501283",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643591",
				"1643591",
				"1519733946663829504",
				"阿瓦卡",
				"1901000000501286",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643593",
				"1643593",
				"1519688630895902720",
				"尼尔森",
				"1901000000501279",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643595",
				"1643595",
				"1519688686105526272",
				"科普兰",
				"1901000000501311",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643637",
				"1643637",
				"1519824549854576640",
				"塞勒斯",
				"1901000000501286",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643640",
				"1643640",
				"1519915149761183744",
				"乌德",
				"1901000000501288",
				"auto",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:1643717",
				"1643717",
				"1519688673233207296",
				"迪克斯",
				"1901000000501329",
				"manual",
				[68e4],
				[68e4],
				["NONE"],
				null
			],
			[
				"nba:201142",
				"201142",
				"1901000000441364",
				"杜兰特",
				"1901000000501311",
				"auto",
				[439e5, 461e5],
				[439e5, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:201143",
				"201143",
				"1901000000441373",
				"霍福德",
				"1901000000501331",
				"auto",
				[682e4, 716e4],
				[682e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:201144",
				"201144",
				"1901000000441854",
				"康利",
				"1901000000501263",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:201572",
				"201572",
				"1901000000442013",
				"洛佩斯",
				"1901000000501333",
				"manual",
				[919e4],
				[919e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:201599",
				"201599",
				"1901000000442016",
				"乔丹",
				"1901000000501296",
				"manual",
				[388e4, 407e4],
				[388e4, 407e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:201935",
				"201935",
				"1901000000442287",
				"哈登",
				"1901000000501288",
				"auto",
				[
					2994e4,
					3233e4,
					3473e4
				],
				[
					2994e4,
					3233e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:201939",
				"201939",
				"1901000000442301",
				"库里",
				"1901000000501331",
				"manual",
				[6259e4],
				[6259e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:201942",
				"201942",
				"1901000000442308",
				"德罗赞",
				"1901000000501301",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:201950",
				"201950",
				"1901000000442355",
				"霍勒迪",
				"1901000000501325",
				"auto",
				[348e5, 372e5],
				[348e5, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:202331",
				"202331",
				"1901000000442697",
				"乔治",
				"1901000000501263",
				"auto",
				[5413e4, 5659e4],
				[5413e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:202681",
				"202681",
				"1901000000443039",
				"欧文",
				"1901000000501300",
				"auto",
				[3949e4, 4242e4],
				[3949e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:202691",
				"202691",
				"1901000000443084",
				"汤普森",
				"1901000000501267",
				"auto",
				[56e5, 588e4],
				[56e5, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:202695",
				"202695",
				"1901000000443105",
				"伦纳德",
				"1901000000501298",
				"manual",
				[503e5],
				[503e5],
				["NONE"],
				"UFA"
			],
			[
				"nba:202696",
				"202696",
				"1901000000443109",
				"武切维奇",
				"1901000000501279",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:202699",
				"202699",
				"1901000000443121",
				"哈里斯",
				"1901000000501317",
				"auto",
				[1504e4, 158e5],
				[1504e4, 158e5],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:202710",
				"202710",
				"1901000000443162",
				"巴特勒",
				"1901000000501331",
				"auto",
				[5683e4],
				[5683e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203076",
				"203076",
				"1901000000443369",
				"戴维斯",
				"1901000000501283",
				"auto",
				[5846e4, 6279e4],
				[5846e4, 6279e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:203078",
				"203078",
				"1901000000443378",
				"比尔",
				"1901000000501333",
				"auto",
				[642e4, 675e4],
				[642e4, 0],
				["NONE", "PLAYER_OPTION"],
				null
			],
			[
				"nba:203081",
				"203081",
				"1901000000443393",
				"利拉德",
				"1901000000501325",
				"auto",
				[134e5, 141e5],
				[134e5, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:203083",
				"203083",
				"1901000000443405",
				"德拉蒙德",
				"1901000000501273",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				null
			],
			[
				"nba:203084",
				"203084",
				"1901000000443397",
				"巴恩斯",
				"1901000000501317",
				"auto",
				[8e6],
				[8e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:203110",
				"203110",
				"1901000000443505",
				"格林",
				"1901000000501331",
				"auto",
				[2768e4],
				[2768e4],
				["NONE"],
				null
			],
			[
				"nba:203114",
				"203114",
				"1901000000443521",
				"米德尔顿",
				"1901000000501283",
				"auto",
				[
					559e4,
					587e4,
					615e4
				],
				[
					559e4,
					587e4,
					615e4
				],
				[
					"NONE",
					"NONE",
					"NONE"
				],
				"UFA"
			],
			[
				"nba:203468",
				"203468",
				"1901000000447934",
				"麦科勒姆",
				"1901000000501284",
				"auto",
				[21e6],
				[21e6],
				["NONE"],
				"UFA"
			],
			[
				"nba:203471",
				"203471",
				"1901000000447588",
				"施罗德",
				"1901000000501334",
				"auto",
				[1481e4, 1551e4],
				[1481e4, 1551e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:203484",
				"203484",
				"1901000000447661",
				"波普",
				"1901000000501281",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203497",
				"203497",
				"1901000000447892",
				"戈贝尔",
				"1901000000501315",
				"auto",
				[365e5, 38e6],
				[365e5, 38e6],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:203501",
				"203501",
				"1901000000447786",
				"哈达威",
				"1901000000501267",
				"auto",
				[607e4],
				[607e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203507",
				"203507",
				"1901000000447722",
				"阿德托昆博",
				"1901000000501267",
				"manual",
				[5846e4, 6279e4],
				[5846e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:203897",
				"203897",
				"1901000000448228",
				"拉文",
				"1901000000501321",
				"auto",
				[4897e4],
				[4897e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203903",
				"203903",
				"1901000000448358",
				"克拉克森",
				"1901000000501273",
				"auto",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203914",
				"203914",
				"1901000000448410",
				"哈里斯",
				"1901000000501290",
				"auto",
				[382e4],
				[382e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203924",
				"203924",
				"1901000000448513",
				"格兰特",
				"1901000000501313",
				"auto",
				[3421e4, 3641e4],
				[3421e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:203932",
				"203932",
				"1901000000448421",
				"戈登",
				"1901000000501301",
				"auto",
				[
					3198e4,
					3454e4,
					3709e4
				],
				[
					3198e4,
					3454e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:203935",
				"203935",
				"1901000000448312",
				"斯马特",
				"1901000000501311",
				"auto",
				[606e4, 637e4],
				[606e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:203937",
				"203937",
				"1901000000448263",
				"李凯尔",
				"1901000000501298",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203944",
				"203944",
				"1901000000448352",
				"兰德尔",
				"1901000000501336",
				"auto",
				[3333e4, 358e5],
				[3333e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:203952",
				"203952",
				"1901000000448486",
				"威金斯",
				"1901000000501267",
				"manual",
				[
					3017e4,
					1651e4,
					1732e4
				],
				[
					3017e4,
					1651e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:203954",
				"203954",
				"1901000000448497",
				"恩比德",
				"1901000000501281",
				"auto",
				[
					5799e4,
					6262e4,
					6726e4
				],
				[
					5799e4,
					6262e4,
					0
				],
				[
					"NONE",
					"NONE",
					"PLAYER_OPTION"
				],
				"UFA"
			],
			[
				"nba:203992",
				"203992",
				"1901000000471673",
				"波格丹诺维奇",
				"1901000000501311",
				"manual",
				[245e4],
				[245e4],
				["NONE"],
				"UFA"
			],
			[
				"nba:203994",
				"203994",
				"1901000000448402",
				"努尔基奇",
				"1901000000501320",
				"auto",
				[1146e4, 1054e4],
				[1146e4, 1054e4],
				["NONE", "NONE"],
				"UFA"
			],
			[
				"nba:203999",
				"203999",
				"1901000000448416",
				"约基奇",
				"1901000000501301",
				"auto",
				[59e6, 6284e4],
				[59e6, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			],
			[
				"nba:204001",
				"204001",
				"1901000000468048",
				"波尔津吉斯",
				"1901000000501331",
				"auto",
				[2e7, 2e7],
				[2e7, 2e7],
				["NONE", "NONE"],
				null
			],
			[
				"nba:204456",
				"204456",
				"1901000000469009",
				"麦康奈尔",
				"1901000000501292",
				"auto",
				[
					11e6,
					118e5,
					118e5
				],
				[
					11e6,
					118e5,
					0
				],
				[
					"NONE",
					"NONE",
					"TEAM_OPTION"
				],
				"UFA"
			],
			[
				"nba:2544",
				"2544",
				"1901000000440096",
				"詹姆斯",
				"1901000000501281",
				"auto",
				[388e4, 407e4],
				[388e4, 0],
				["NONE", "PLAYER_OPTION"],
				"UFA"
			]
		];
		return {
			...{
				"schemaVersion": 1,
				"season": "2026-27",
				"source": {
					"provider": "user-provided workbook",
					"fileName": "虎扑球员薪资合同0923.xlsx",
					"sheet": "球员历年薪资",
					"currency": "USD",
					"unit": "yuan"
				},
				"unmatchedSourcePlayers": [{
					"sourcePlayerId": "1397428056414486528",
					"sourcePlayerName": "琼斯",
					"sourceTeamId": "1901000000501301",
					"sourceTeamName": "掘金",
					"reason": "duplicate_target"
				}]
			},
			contracts: rows.map((row) => Object.fromEntries(keys.map((key, i) => [key, row[i]])))
		};
	})();
	d["freeAgentProjections"] = (function() {
		const keys = [
			"canonicalPlayerId",
			"nbaPlayerId",
			"hupuPlayerId",
			"fullName",
			"aliases",
			"teamAbbreviation",
			"jerseyNumber",
			"position",
			"age",
			"heightCm",
			"weightKg",
			"season",
			"stats",
			"projection",
			"portraitPath",
			"secondaryPosition",
			"positionSource"
		], projectionKeys = [
			"attributes",
			"overall",
			"potential",
			"durability",
			"personalitySeed",
			"qualityFlags"
		], attributeKeys = [
			"shooting",
			"finishing",
			"playmaking",
			"perimeterDefense",
			"interiorDefense",
			"rebounding",
			"athleticism",
			"basketballIq"
		], qualityFlags = [[
			"BIRTHDATE_VERIFIED",
			"NBA_2K27_FULL_PROFILE",
			"NBA_2K27_API_SNAPSHOT"
		], [
			"NO_TRACKING_DEFENSE_FALLBACK",
			"BIRTHDATE_VERIFIED",
			"NBA_2K27_PROFILE_UNAVAILABLE",
			"ENGINE_BASIC_STATS_ESTIMATE"
		]], rows = [
			[
				"nba:1628396",
				"1628396",
				null,
				"Tony Bradley",
				[],
				"FA",
				"13",
				"C",
				28,
				208,
				112,
				"2026-27",
				{
					"base": {
						"FGA": 2.9,
						"FG3A": .1,
						"GP": 41,
						"MIN": 11,
						"STL": .1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .136 }
				},
				[
					[
						52,
						74,
						44,
						45,
						67,
						75,
						66,
						55
					],
					71,
					71,
					77,
					"516ca880a049fae1",
					0
				],
				"./player-portraits/nba-1628396.png",
				null,
				"NBA2K"
			],
			[
				"nba:1628467",
				"1628467",
				null,
				"Maxi Kleber",
				[],
				"FA",
				"14",
				"C",
				34,
				208,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 1.7,
						"FG3A": .6,
						"GP": 43,
						"MIN": 10.7,
						"STL": .4,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .092 }
				},
				[
					[
						62,
						74,
						59,
						67,
						74,
						59,
						69,
						63
					],
					72,
					72,
					67,
					"a2c1c2fdf418f7e8",
					0
				],
				"./player-portraits/nba-1628467.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:1628971",
				"1628971",
				null,
				"Bruce Brown",
				[],
				"FA",
				"11",
				"SF",
				30,
				193,
				92,
				"2026-27",
				{
					"base": {
						"FGA": 6.4,
						"FG3A": 1.8,
						"GP": 82,
						"MIN": 24.4,
						"STL": 1,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						65,
						57,
						75,
						72,
						62,
						53,
						80,
						74
					],
					75,
					75,
					84,
					"8c4c862b3a22c654",
					0
				],
				"./player-portraits/nba-1628971.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:1628988",
				"1628988",
				null,
				"Aaron Holiday",
				[],
				"FA",
				"0",
				"SG",
				29,
				183,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 4.4,
						"FG3A": 3,
						"GP": 57,
						"MIN": 13.7,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .159 }
				},
				[
					[
						77,
						60,
						76,
						60,
						44,
						38,
						72,
						69
					],
					72,
					72,
					81,
					"050b80b98b0e0261",
					0
				],
				"./player-portraits/nba-1628988.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:1629216",
				"1629216",
				null,
				"Gabe Vincent",
				[],
				"FA",
				"4",
				"PG",
				30,
				188,
				91,
				"2026-27",
				{
					"base": {
						"FGA": 4.1,
						"FG3A": 3.3,
						"GP": 53,
						"MIN": 16.6,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .119 }
				},
				[
					[
						72,
						50,
						72,
						54,
						42,
						35,
						70,
						63
					],
					72,
					72,
					71,
					"6b3a630633abea7f",
					0
				],
				"./player-portraits/nba-1629216.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1629599",
				"1629599",
				null,
				"Amir Coffey",
				[],
				"FA",
				"2",
				"SF",
				29,
				201,
				95,
				"2026-27",
				{
					"base": {
						"FGA": 2.5,
						"FG3A": 1.1,
						"GP": 46,
						"MIN": 10.7,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .117 }
				},
				[
					[
						74,
						64,
						68,
						57,
						53,
						44,
						72,
						60
					],
					72,
					72,
					79,
					"419794c5eedbb9e3",
					0
				],
				"./player-portraits/nba-1629599.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1630165",
				"1630165",
				null,
				"Killian Hayes",
				[],
				"FA",
				"7",
				"PG",
				25,
				193,
				88,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 2.7,
						"GP": 23,
						"MIN": 17.6,
						"STL": .9,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .179 }
				},
				[
					[
						66,
						58,
						80,
						67,
						56,
						52,
						77,
						69
					],
					71,
					72,
					83,
					"cbdd750d52aa9a69",
					0
				],
				"./player-portraits/nba-1630165.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1630214",
				"1630214",
				null,
				"Xavier Tillman",
				[],
				"FA",
				"26",
				"C",
				27,
				203,
				111,
				"2026-27",
				{
					"base": {
						"FGA": 1.5,
						"FG3A": .6,
						"GP": 30,
						"MIN": 6.1,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .127 }
				},
				[
					[
						59,
						74,
						54,
						65,
						70,
						65,
						70,
						61
					],
					70,
					70,
					79,
					"ac9ea4855e522ee9",
					0
				],
				"./player-portraits/nba-1630214.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:1630322",
				"1630322",
				null,
				"Lindy Waters III",
				[],
				"FA",
				"43",
				"SG",
				29,
				196,
				95,
				"2026-27",
				{
					"base": {
						"FGA": 2.2,
						"FG3A": 2,
						"GP": 40,
						"MIN": 7.1,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .141 }
				},
				[
					[
						79,
						59,
						61,
						58,
						52,
						52,
						64,
						62
					],
					71,
					71,
					72,
					"5a73418fb46b4885",
					0
				],
				"./player-portraits/nba-1630322.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:1630536",
				"1630536",
				null,
				"Sharife Cooper",
				[],
				"FA",
				"13",
				"PG",
				25,
				183,
				80,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 1.9,
						"GP": 41,
						"MIN": 17.1,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .197 }
				},
				[
					[
						75,
						52,
						80,
						57,
						40,
						48,
						77,
						57
					],
					71,
					72,
					84,
					"a04af995cfd344d4",
					0
				],
				"./player-portraits/nba-1630536.png",
				null,
				"NBA2K"
			],
			[
				"nba:1630587",
				"1630587",
				null,
				"Isaiah Livers",
				[],
				"FA",
				"18",
				"SF",
				28,
				198,
				105,
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": 1.1,
						"GP": 36,
						"MIN": 9.6,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .094 }
				},
				[
					[
						75,
						56,
						63,
						58,
						46,
						44,
						71,
						61
					],
					71,
					71,
					68,
					"c56fa0501ae49cc6",
					0
				],
				"./player-portraits/nba-1630587.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:1630604",
				"1630604",
				null,
				"E.J. Liddell",
				[],
				"FA",
				"9",
				"PF",
				25,
				198,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 4.3,
						"FG3A": 2,
						"GP": 26,
						"MIN": 13.4,
						"STL": .2,
						"BLK": .4
					},
					"advanced": { "USG_PCT": .168 }
				},
				[
					[
						68,
						72,
						57,
						50,
						65,
						64,
						74,
						52
					],
					70,
					71,
					84,
					"5ea05675e60b55a0",
					0
				],
				"./player-portraits/nba-1630604.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:1630623",
				"1630623",
				null,
				"Tyson Etienne",
				[],
				"FA",
				"10",
				"PG",
				27,
				183,
				91,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 4.5,
						"GP": 24,
						"MIN": 15.8,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .198 }
				},
				[
					[
						64,
						60,
						69,
						59,
						50,
						52,
						59,
						64
					],
					62,
					62,
					77,
					"a04a3a95eebbbb19",
					1
				],
				"./player-portraits/nba-1630623.png",
				null,
				"INFERRED"
			],
			[
				"nba:1630625",
				"1630625",
				null,
				"Dalano Banton",
				[],
				"FA",
				"45",
				"PG",
				26,
				203,
				92,
				"2026-27",
				{
					"base": {
						"FGA": 2,
						"FG3A": .2,
						"GP": 6,
						"MIN": 10.3,
						"STL": .3,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .152 }
				},
				[
					[
						69,
						57,
						76,
						63,
						55,
						47,
						75,
						65
					],
					72,
					72,
					78,
					"fdc045a265392c16",
					0
				],
				"./player-portraits/nba-1630625.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1630639",
				"1630639",
				null,
				"A.J. Lawson",
				[],
				"FA",
				"0",
				"SF",
				26,
				198,
				81,
				"2026-27",
				{
					"base": {
						"FGA": 3.3,
						"FG3A": 1.9,
						"GP": 24,
						"MIN": 9.4,
						"STL": .5,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .172 }
				},
				[
					[
						73,
						67,
						63,
						55,
						52,
						60,
						75,
						64
					],
					72,
					72,
					84,
					"a93c95a8ac03fe31",
					0
				],
				"./player-portraits/nba-1630639.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1630644",
				"1630644",
				null,
				"Mac McClung",
				[],
				"FA",
				"5",
				"SG",
				27,
				188,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 2.7,
						"GP": 11,
						"MIN": 12.3,
						"STL": 1,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .199 }
				},
				[
					[
						68,
						66,
						73,
						57,
						43,
						54,
						74,
						57
					],
					70,
					70,
					78,
					"50e8b3632c1908b9",
					0
				],
				"./player-portraits/nba-1630644.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:1630699",
				"1630699",
				null,
				"MarJon Beauchamp",
				[],
				"FA",
				"16",
				"SF",
				25,
				201,
				90,
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 3.4,
						"GP": 14,
						"MIN": 14,
						"STL": .6,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .203 }
				},
				[
					[
						71,
						69,
						67,
						67,
						65,
						69,
						66,
						68
					],
					70,
					71,
					70,
					"db3f94218383742d",
					1
				],
				"./player-portraits/nba-1630699.png",
				null,
				"INFERRED"
			],
			[
				"nba:1630811",
				"1630811",
				null,
				"Keaton Wallace",
				[],
				"FA",
				"2",
				"PG",
				27,
				190,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 3.2,
						"FG3A": 1.9,
						"GP": 53,
						"MIN": 10.1,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .161 }
				},
				[
					[
						75,
						55,
						73,
						71,
						53,
						45,
						74,
						70
					],
					72,
					72,
					79,
					"0f2b8ac3969ac5c1",
					0
				],
				"./player-portraits/nba-1630811.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1630828",
				"1630828",
				null,
				"Alex Antetokounmpo",
				[],
				"FA",
				"29",
				"SF",
				25,
				203,
				97,
				"2026-27",
				{
					"base": {
						"FGA": 1.3,
						"FG3A": 1.2,
						"GP": 6,
						"MIN": 3.4,
						"STL": 0,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .314 }
				},
				[
					[
						69,
						68,
						65,
						67,
						65,
						67,
						66,
						66
					],
					68,
					69,
					70,
					"a0ea4a649409257c",
					1
				],
				"./player-portraits/nba-1630828.png",
				null,
				"INFERRED"
			],
			[
				"nba:1630846",
				"1630846",
				null,
				"Olivier Sarr",
				[],
				"FA",
				"33",
				"C",
				27,
				208,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": .8,
						"GP": 4,
						"MIN": 9.8,
						"STL": .5,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .108 }
				},
				[
					[
						65,
						66,
						48,
						40,
						62,
						72,
						71,
						49
					],
					68,
					68,
					77,
					"c5e7be61eb1282eb",
					0
				],
				"./player-portraits/nba-1630846.png",
				null,
				"NBA2K"
			],
			[
				"nba:1631102",
				"1631102",
				null,
				"TyTy Washington Jr.",
				[],
				"FA",
				"14",
				"PG",
				24,
				190,
				88,
				"2026-27",
				{
					"base": {
						"FGA": 1.2,
						"FG3A": .5,
						"GP": 16,
						"MIN": 5.5,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .113 }
				},
				[
					[
						71,
						57,
						73,
						59,
						50,
						43,
						79,
						61
					],
					69,
					71,
					83,
					"354aed2ff5cf25e8",
					0
				],
				"./player-portraits/nba-1631102.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1631104",
				"1631104",
				null,
				"Blake Wesley",
				[],
				"FA",
				"1",
				"PG",
				23,
				193,
				86,
				"2026-27",
				{
					"base": {
						"FGA": 4,
						"FG3A": 1.2,
						"GP": 31,
						"MIN": 11.6,
						"STL": .5,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .189 }
				},
				[
					[
						58,
						67,
						78,
						73,
						49,
						44,
						75,
						64
					],
					71,
					74,
					71,
					"607f6e27def9473c",
					0
				],
				"./player-portraits/nba-1631104.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1631105",
				"1631105",
				null,
				"Jalen Duren",
				[],
				"FA",
				"0",
				"C",
				22,
				208,
				113,
				"2026-27",
				{
					"base": {
						"FGA": 11.5,
						"FG3A": 0,
						"GP": 70,
						"MIN": 28.2,
						"STL": .8,
						"BLK": .8
					},
					"advanced": { "USG_PCT": .231 }
				},
				[
					[
						61,
						86,
						55,
						68,
						85,
						93,
						81,
						72
					],
					85,
					89,
					89,
					"c9b1505d759d45b4",
					0
				],
				"./player-portraits/nba-1631105.png",
				null,
				"NBA2K"
			],
			[
				"nba:1631111",
				"1631111",
				null,
				"Wendell Moore Jr.",
				[],
				"FA",
				"14",
				"SF",
				25,
				196,
				98,
				"2026-27",
				{
					"base": {
						"FGA": 1.2,
						"FG3A": .2,
						"GP": 6,
						"MIN": 9.9,
						"STL": .3,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .066 }
				},
				[
					[
						71,
						64,
						58,
						67,
						58,
						61,
						76,
						63
					],
					70,
					71,
					82,
					"f56d37c6f515a057",
					0
				],
				"./player-portraits/nba-1631111.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1631116",
				"1631116",
				null,
				"Patrick Baldwin Jr.",
				[],
				"FA",
				"23",
				"PF",
				23,
				213,
				100,
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 1.6,
						"GP": 9,
						"MIN": 11.4,
						"STL": .3,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						71,
						64,
						54,
						53,
						58,
						69,
						67,
						57
					],
					70,
					73,
					82,
					"0692ee30c6b7b692",
					0
				],
				"./player-portraits/nba-1631116.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:1631120",
				"1631120",
				null,
				"JD Davison",
				[],
				"FA",
				"4",
				"PG",
				23,
				185,
				88,
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1.1,
						"GP": 28,
						"MIN": 7.8,
						"STL": .2,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .153 }
				},
				[
					[
						66,
						57,
						78,
						57,
						45,
						48,
						75,
						56
					],
					69,
					72,
					82,
					"aaf9ca10a2eeb41b",
					0
				],
				"./player-portraits/nba-1631120.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1631166",
				"1631166",
				null,
				"Drew Timme",
				[],
				"FA",
				"17",
				"C",
				26,
				206,
				107,
				"2026-27",
				{
					"base": {
						"FGA": 2.4,
						"FG3A": .9,
						"GP": 27,
						"MIN": 8.7,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .155 }
				},
				[
					[
						73,
						71,
						55,
						43,
						53,
						59,
						61,
						56
					],
					70,
					70,
					84,
					"cae6c4e62eb90dfe",
					0
				],
				"./player-portraits/nba-1631166.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:1631211",
				"1631211",
				null,
				"Trevor Keels",
				[],
				"FA",
				"3",
				"SG",
				23,
				190,
				98,
				"2026-27",
				{
					"base": {
						"FGA": 1.5,
						"FG3A": 1.1,
						"GP": 8,
						"MIN": 1.9,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .261 }
				},
				[
					[
						68,
						59,
						75,
						56,
						48,
						46,
						76,
						61
					],
					68,
					71,
					79,
					"e9819655179bff1a",
					0
				],
				"./player-portraits/nba-1631211.png",
				null,
				"NBA2K"
			],
			[
				"nba:1631213",
				"1631213",
				null,
				"Tyrese Martin",
				[],
				"FA",
				"23",
				"SG",
				27,
				198,
				98,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 3.6,
						"GP": 46,
						"MIN": 16.9,
						"STL": .5,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						72,
						61,
						72,
						56,
						52,
						53,
						70,
						64
					],
					71,
					71,
					82,
					"4ee7cd5de855bede",
					0
				],
				"./player-portraits/nba-1631213.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:1631223",
				"1631223",
				null,
				"David Roddy",
				[],
				"FA",
				"45",
				"PF",
				25,
				196,
				116,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": 2.2,
						"GP": 5,
						"MIN": 14.6,
						"STL": .8,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .191 }
				},
				[
					[
						69,
						69,
						59,
						59,
						62,
						62,
						77,
						57
					],
					70,
					71,
					85,
					"d6ba31b0acc0f0d2",
					0
				],
				"./player-portraits/nba-1631223.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:1631338",
				"1631338",
				null,
				"Mouhamadou Gueye",
				[],
				"FA",
				"16",
				"C",
				28,
				206,
				95,
				"2026-27",
				{
					"base": {
						"FGA": 5.5,
						"FG3A": 2.5,
						"GP": 2,
						"MIN": 22.7,
						"STL": 1,
						"BLK": .5
					},
					"advanced": { "USG_PCT": .138 }
				},
				[
					[
						54,
						63,
						48,
						48,
						63,
						69,
						68,
						44
					],
					68,
					68,
					77,
					"7ec6d8f3bb682b64",
					0
				],
				"./player-portraits/nba-1631338.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:1631466",
				"1631466",
				null,
				"Nate Williams",
				[],
				"FA",
				"19",
				"SF",
				27,
				196,
				93,
				"2026-27",
				{
					"base": {
						"FGA": 6.3,
						"FG3A": 2.1,
						"GP": 14,
						"MIN": 17.1,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .192 }
				},
				[
					[
						75,
						58,
						62,
						47,
						39,
						48,
						70,
						56
					],
					71,
					71,
					79,
					"16c3949bb81451af",
					0
				],
				"./player-portraits/nba-1631466.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1641733",
				"1641733",
				null,
				"Nick Smith Jr.",
				[],
				"FA",
				"20",
				"PG",
				22,
				188,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 2.9,
						"GP": 30,
						"MIN": 12.5,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .212 }
				},
				[
					[
						76,
						67,
						71,
						53,
						42,
						37,
						78,
						59
					],
					71,
					75,
					86,
					"ad6448d46e9247b8",
					0
				],
				"./player-portraits/nba-1641733.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1641755",
				"1641755",
				null,
				"Kevin McCullar Jr.",
				[],
				"FA",
				"9",
				"SF",
				25,
				198,
				95,
				"2026-27",
				{
					"base": {
						"FGA": 2.2,
						"FG3A": 1.1,
						"GP": 21,
						"MIN": 7.4,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .166 }
				},
				[
					[
						67,
						68,
						62,
						65,
						58,
						62,
						76,
						58
					],
					70,
					71,
					84,
					"d6fa6cf1d892bfd8",
					0
				],
				"./player-portraits/nba-1641755.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1641807",
				"1641807",
				null,
				"Norchad Omier",
				[],
				"FA",
				null,
				"PF",
				25,
				201,
				112,
				"2026-27",
				{
					"base": {
						"FGA": 1.7,
						"FG3A": .2,
						"GP": 6,
						"MIN": 3.9,
						"STL": .2,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .18 }
				},
				[
					[
						64,
						65,
						48,
						58,
						58,
						75,
						72,
						51
					],
					68,
					69,
					83,
					"fd71fc799e321f00",
					0
				],
				"./player-portraits/nba-1641807.png",
				"C",
				"NBA2K"
			],
			[
				"nba:1641810",
				"1641810",
				null,
				"Antonio Reeves",
				[],
				"FA",
				"12",
				"SG",
				25,
				196,
				93,
				"2026-27",
				{
					"base": {
						"FGA": 2,
						"FG3A": 1.3,
						"GP": 10,
						"MIN": 6.8,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .133 }
				},
				[
					[
						76,
						63,
						62,
						51,
						40,
						41,
						73,
						55
					],
					70,
					71,
					85,
					"08bcc1762e5207a7",
					0
				],
				"./player-portraits/nba-1641810.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:1642443",
				"1642443",
				null,
				"Jahmir Young",
				[],
				"FA",
				"17",
				"PG",
				25,
				183,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 1.8,
						"FG3A": .6,
						"GP": 14,
						"MIN": 4.2,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .178 }
				},
				[
					[
						64,
						61,
						70,
						62,
						53,
						54,
						62,
						66
					],
					62,
					63,
					58,
					"cf386e83f33cb9f4",
					1
				],
				"./player-portraits/nba-1642443.png",
				null,
				"INFERRED"
			],
			[
				"nba:1642490",
				"1642490",
				null,
				"Josh Oduro",
				[],
				"FA",
				null,
				"PF",
				25,
				206,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 5.7,
						"FG3A": .7,
						"GP": 3,
						"MIN": 27.3,
						"STL": 0,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .09 }
				},
				[
					[
						64,
						65,
						59,
						54,
						59,
						66,
						68,
						56
					],
					68,
					69,
					84,
					"baa9fc6f78c3872e",
					0
				],
				"./player-portraits/nba-1642490.png",
				"C",
				"NBA2K"
			],
			[
				"nba:1642917",
				"1642917",
				null,
				"Max Shulga",
				[],
				"FA",
				"44",
				"PG",
				24,
				193,
				95,
				"2026-27",
				{
					"base": {
						"FGA": .7,
						"FG3A": .4,
						"GP": 11,
						"MIN": 3.3,
						"STL": .1,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .128 }
				},
				[
					[
						71,
						55,
						72,
						60,
						43,
						45,
						68,
						57
					],
					68,
					70,
					83,
					"78ac9ac369b2c25c",
					0
				],
				"./player-portraits/nba-1642917.png",
				"SG",
				"NBA2K"
			],
			[
				"nba:1642938",
				"1642938",
				null,
				"Curtis Jones",
				[],
				"FA",
				"1",
				"SG",
				24,
				190,
				88,
				"2026-27",
				{
					"base": {
						"FGA": 2.7,
						"FG3A": 1.8,
						"GP": 10,
						"MIN": 8.8,
						"STL": .4,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .142 }
				},
				[
					[
						69,
						62,
						64,
						66,
						55,
						52,
						74,
						59
					],
					68,
					70,
					83,
					"df0bab2d72b67525",
					0
				],
				"./player-portraits/nba-1642938.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:1642950",
				"1642950",
				null,
				"Lachlan Olbrich",
				[],
				"FA",
				"47",
				"SF",
				22,
				203,
				107,
				"2026-27",
				{
					"base": {
						"FGA": 2.1,
						"FG3A": .5,
						"GP": 37,
						"MIN": 9.3,
						"STL": .3,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .125 }
				},
				[
					[
						65,
						65,
						64,
						64,
						62,
						67,
						63,
						64
					],
					65,
					69,
					81,
					"c45ad9d1d7bd6611",
					1
				],
				"./player-portraits/nba-1642950.png",
				null,
				"INFERRED"
			],
			[
				"nba:1643060",
				"1643060",
				null,
				"Hayden Gray",
				[],
				"FA",
				null,
				"SG",
				23,
				193,
				86,
				"2026-27",
				{
					"base": {
						"FGA": 3,
						"FG3A": 1,
						"GP": 1,
						"MIN": 24.8,
						"STL": 1,
						"BLK": 1
					},
					"advanced": { "USG_PCT": .079 }
				},
				[
					[
						65,
						63,
						73,
						69,
						53,
						41,
						74,
						59
					],
					68,
					71,
					83,
					"909a7a8c11b1fdf4",
					0
				],
				"./player-portraits/nba-1643060.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:201145",
				"201145",
				null,
				"Jeff Green",
				[],
				"FA",
				"32",
				"PF",
				40,
				203,
				107,
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1.5,
						"GP": 30,
						"MIN": 5.8,
						"STL": .1,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .171 }
				},
				[
					[
						70,
						75,
						60,
						58,
						66,
						46,
						77,
						56
					],
					71,
					71,
					75,
					"71b03b07c8937f6d",
					0
				],
				"./player-portraits/nba-201145.png",
				"C",
				"NBA2K"
			],
			[
				"nba:201567",
				"201567",
				null,
				"Kevin Love",
				[],
				"FA",
				"42",
				"C",
				38,
				208,
				114,
				"2026-27",
				{
					"base": {
						"FGA": 5.4,
						"FG3A": 3.8,
						"GP": 37,
						"MIN": 16.6,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .161 }
				},
				[
					[
						75,
						74,
						58,
						51,
						66,
						82,
						65,
						60
					],
					74,
					74,
					71,
					"f3c7146ce072cd92",
					0
				],
				"./player-portraits/nba-201567.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:202066",
				"202066",
				null,
				"Garrett Temple",
				[],
				"FA",
				"17",
				"SG",
				40,
				196,
				88,
				"2026-27",
				{
					"base": {
						"FGA": .7,
						"FG3A": .5,
						"GP": 22,
						"MIN": 3.3,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .152 }
				},
				[
					[
						64,
						55,
						68,
						72,
						55,
						53,
						68,
						68
					],
					70,
					70,
					70,
					"63b4c1b91a8f2891",
					0
				],
				"./player-portraits/nba-202066.png",
				"SF",
				"NBA2K"
			],
			[
				"nba:202685",
				"202685",
				null,
				"Jonas Valančiūnas",
				[],
				"FA",
				"17",
				"C",
				34,
				211,
				120,
				"2026-27",
				{
					"base": {
						"FGA": 6,
						"FG3A": .4,
						"GP": 65,
						"MIN": 13.4,
						"STL": .2,
						"BLK": .6
					},
					"advanced": { "USG_PCT": .26 }
				},
				[
					[
						74,
						81,
						44,
						43,
						70,
						87,
						67,
						59
					],
					77,
					77,
					77,
					"52f52c2f5b835653",
					0
				],
				"./player-portraits/nba-202685.png",
				null,
				"NBA2K"
			],
			[
				"nba:202687",
				"202687",
				null,
				"Bismack Biyombo",
				[],
				"FA",
				"18",
				"C",
				34,
				203,
				116,
				"2026-27",
				{
					"base": {
						"FGA": .6,
						"FG3A": 0,
						"GP": 25,
						"MIN": 5.7,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .082 }
				},
				[
					[
						46,
						66,
						39,
						56,
						81,
						75,
						68,
						60
					],
					70,
					70,
					77,
					"4856ce77b215aef8",
					0
				],
				"./player-portraits/nba-202687.png",
				null,
				"NBA2K"
			],
			[
				"nba:203482",
				"203482",
				null,
				"Kelly Olynyk",
				[],
				"FA",
				"8",
				"C",
				35,
				213,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 2.3,
						"FG3A": 1.1,
						"GP": 42,
						"MIN": 8.6,
						"STL": .4,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .16 }
				},
				[
					[
						67,
						77,
						57,
						54,
						66,
						69,
						59,
						57
					],
					72,
					72,
					73,
					"dc7382a1603fc06e",
					0
				],
				"./player-portraits/nba-203482.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:203486",
				"203486",
				null,
				"Mason Plumlee",
				[],
				"FA",
				"45",
				"C",
				36,
				213,
				115,
				"2026-27",
				{
					"base": {
						"FGA": .7,
						"FG3A": 0,
						"GP": 20,
						"MIN": 8.6,
						"STL": .5,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .074 }
				},
				[
					[
						56,
						79,
						60,
						53,
						73,
						83,
						70,
						57
					],
					72,
					72,
					69,
					"647b6e592c9b807e",
					0
				],
				"./player-portraits/nba-203486.png",
				null,
				"NBA2K"
			],
			[
				"nba:203552",
				"203552",
				null,
				"Seth Curry",
				[],
				"FA",
				"31",
				"SG",
				36,
				185,
				84,
				"2026-27",
				{
					"base": {
						"FGA": 4.9,
						"FG3A": 2.5,
						"GP": 10,
						"MIN": 13.3,
						"STL": .3,
						"BLK": 0
					},
					"advanced": { "USG_PCT": .169 }
				},
				[
					[
						82,
						52,
						70,
						50,
						38,
						44,
						73,
						59
					],
					72,
					72,
					61,
					"687e57d8aa41f0df",
					0
				],
				"./player-portraits/nba-203552.png",
				"PG",
				"NBA2K"
			],
			[
				"nba:203648",
				"203648",
				null,
				"Thanasis Antetokounmpo",
				[],
				"FA",
				"43",
				"PF",
				34,
				201,
				99,
				"2026-27",
				{
					"base": {
						"FGA": .9,
						"FG3A": .1,
						"GP": 34,
						"MIN": 4.4,
						"STL": .4,
						"BLK": .2
					},
					"advanced": { "USG_PCT": .154 }
				},
				[
					[
						62,
						67,
						62,
						49,
						49,
						62,
						78,
						55
					],
					69,
					69,
					72,
					"489a967f3f933a9f",
					0
				],
				"./player-portraits/nba-203648.png",
				"C",
				"NBA2K"
			],
			[
				"nba:203926",
				"203926",
				null,
				"Doug McDermott",
				[],
				"FA",
				"7",
				"SF",
				34,
				201,
				102,
				"2026-27",
				{
					"base": {
						"FGA": 4.8,
						"FG3A": 4.2,
						"GP": 29,
						"MIN": 15.1,
						"STL": .2,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .146 }
				},
				[
					[
						73,
						70,
						58,
						49,
						52,
						40,
						65,
						54
					],
					70,
					70,
					75,
					"e03f05e125cfd5fe",
					0
				],
				"./player-portraits/nba-203926.png",
				"PF",
				"NBA2K"
			],
			[
				"nba:203939",
				"203939",
				null,
				"Dwight Powell",
				[],
				"FA",
				"7",
				"C",
				35,
				208,
				109,
				"2026-27",
				{
					"base": {
						"FGA": 1.6,
						"FG3A": .1,
						"GP": 63,
						"MIN": 14.4,
						"STL": .5,
						"BLK": .3
					},
					"advanced": { "USG_PCT": .084 }
				},
				[
					[
						64,
						78,
						54,
						55,
						69,
						71,
						73,
						54
					],
					72,
					72,
					74,
					"8292f5c46e542f81",
					0
				],
				"./player-portraits/nba-203939.png",
				null,
				"NBA2K"
			],
			[
				"nba:204060",
				"204060",
				null,
				"Joe Ingles",
				[],
				"FA",
				"7",
				"PF",
				38,
				203,
				100,
				"2026-27",
				{
					"base": {
						"FGA": 1,
						"FG3A": .6,
						"GP": 27,
						"MIN": 5.7,
						"STL": .3,
						"BLK": .1
					},
					"advanced": { "USG_PCT": .106 }
				},
				[
					[
						69,
						59,
						71,
						73,
						59,
						48,
						72,
						68
					],
					73,
					73,
					70,
					"894de3f3a0b4b4c6",
					0
				],
				"./player-portraits/nba-204060.png",
				"SF",
				"NBA2K"
			]
		];
		return rows.map((row) => Object.fromEntries(keys.map((key, i) => [key, key === "projection" ? Object.fromEntries(projectionKeys.map((field, j) => [field, field === "attributes" ? Object.fromEntries(attributeKeys.map((attribute, k) => [attribute, row[i][j][k]])) : field === "qualityFlags" ? qualityFlags[row[i][j]].slice() : row[i][j]])) : row[i]])));
	})();
	d["currentRoster"] = (function() {
		const keys = [
			"nbaPlayerId",
			"fullName",
			"teamAbbreviation",
			"jerseyNumber",
			"position",
			"height",
			"weight"
		], rows = [
			[
				"203932",
				"Aaron Gordon",
				"DEN",
				"32",
				"F",
				"6-8",
				235
			],
			[
				"1630174",
				"Aaron Nesmith",
				"IND",
				"23",
				"G-F",
				"6-5",
				215
			],
			[
				"1630598",
				"Aaron Wiggins",
				"ATL",
				"21",
				"G",
				"6-5",
				190
			],
			[
				"1642846",
				"Ace Bailey",
				"UTA",
				"19",
				"F",
				"6-9",
				200
			],
			[
				"1641745",
				"Adam Flagler",
				"SAC",
				"14",
				"G",
				"6-1",
				180
			],
			[
				"1643530",
				"Aday Mara",
				"OKC",
				"15",
				"C",
				"7-2",
				255
			],
			[
				"1641737",
				"Adem Bona",
				"PHI",
				"30",
				"F",
				"6-10",
				235
			],
			[
				"1642876",
				"Adou Thiero",
				"LAL",
				"1",
				"G",
				"6-7",
				220
			],
			[
				"1643407",
				"AJ Dybantsa",
				"WAS",
				"4",
				"F",
				"6-9",
				210
			],
			[
				"1631260",
				"AJ Green",
				"MIL",
				"20",
				"G",
				"6-4",
				190
			],
			[
				"1642358",
				"AJ Johnson",
				"NOP",
				"8",
				"G",
				"6-5",
				160
			],
			[
				"1642349",
				"Ajay Mitchell",
				"OKC",
				"25",
				"G",
				"6-4",
				190
			],
			[
				"1643758",
				"AK Okereke",
				"LAL",
				"31",
				"F",
				"6-7",
				244
			],
			[
				"201143",
				"Al Horford",
				"GSW",
				"20",
				"C-F",
				"6-8",
				240
			],
			[
				"1627936",
				"Alex Caruso",
				"OKC",
				"9",
				"G",
				"6-5",
				186
			],
			[
				"1642284",
				"Alex Karaban",
				"SAC",
				"33",
				"F",
				"6-8",
				220
			],
			[
				"1631457",
				"Alex Morales",
				"ORL",
				"30",
				"G",
				"6-6",
				210
			],
			[
				"1642259",
				"Alex Sarr",
				"WAS",
				"20",
				"C",
				"7-0",
				205
			],
			[
				"1642893",
				"Alex Toohey",
				"GSW",
				"22",
				"F",
				"6-8",
				223
			],
			[
				"1642918",
				"Alijah Martin",
				"TOR",
				"55",
				"G",
				"6-2",
				210
			],
			[
				"1643512",
				"Allen Graves",
				"TOR",
				"22",
				"F",
				"6-9",
				225
			],
			[
				"1630578",
				"Alperen Sengun",
				"HOU",
				"28",
				"C",
				"6-11",
				243
			],
			[
				"1643813",
				"Alpha Diallo",
				"DEN",
				null,
				null,
				null,
				null
			],
			[
				"1642873",
				"Amari Williams",
				"BOS",
				"77",
				"F-C",
				"6-11",
				250
			],
			[
				"1641708",
				"Amen Thompson",
				"HOU",
				"1",
				"G-F",
				"6-7",
				200
			],
			[
				"203083",
				"Andre Drummond",
				"NYK",
				"0",
				"C",
				"6-11",
				279
			],
			[
				"1641748",
				"Andre Jackson Jr.",
				"TOR",
				"44",
				"G",
				"6-6",
				209
			],
			[
				"1629614",
				"Andrew Nembhard",
				"IND",
				"2",
				"G-F",
				"6-4",
				191
			],
			[
				"203952",
				"Andrew Wiggins",
				"MIA",
				"22",
				"F",
				"6-6",
				197
			],
			[
				"1629014",
				"Anfernee Simons",
				"PHI",
				"22",
				"G",
				"6-3",
				200
			],
			[
				"1641710",
				"Anthony Black",
				"ORL",
				"0",
				"G",
				"6-7",
				200
			],
			[
				"203076",
				"Anthony Davis",
				"WAS",
				"23",
				"F-C",
				"6-10",
				253
			],
			[
				"1630162",
				"Anthony Edwards",
				"MIN",
				"5",
				"G",
				"6-4",
				225
			],
			[
				"1630264",
				"Anthony Gill",
				"WAS",
				"16",
				"F",
				"6-7",
				230
			],
			[
				"1630574",
				"Ariel Hukporti",
				"PHI",
				"55",
				"C",
				"7-0",
				246
			],
			[
				"1641751",
				"Arthur Kaluma",
				"LAL",
				null,
				"F",
				"6-7",
				225
			],
			[
				"1642854",
				"Asa Newell",
				"ATL",
				"14",
				"F",
				"6-10",
				220
			],
			[
				"1641709",
				"Ausar Thompson",
				"DET",
				"9",
				"G-F",
				"6-7",
				205
			],
			[
				"1630559",
				"Austin Reaves",
				"LAL",
				"15",
				"G",
				"6-5",
				197
			],
			[
				"1630245",
				"Ayo Dosunmu",
				"MIN",
				"13",
				"G",
				"6-4",
				201
			],
			[
				"1642394",
				"Baba Miller",
				"LAC",
				null,
				"F",
				"6-11",
				204
			],
			[
				"1628389",
				"Bam Adebayo",
				"MIA",
				"13",
				"C-F",
				"6-9",
				255
			],
			[
				"1631248",
				"Baylor Scheierman",
				"BOS",
				"55",
				"G",
				"6-6",
				205
			],
			[
				"1642879",
				"Ben Saraf",
				"BKN",
				"77",
				"G",
				"6-6",
				200
			],
			[
				"1641767",
				"Ben Sheppard",
				"IND",
				"26",
				"G",
				"6-6",
				190
			],
			[
				"1627732",
				"Ben Simmons",
				"SAC",
				"25",
				"G-F",
				"6-10",
				240
			],
			[
				"1631097",
				"Bennedict Mathurin",
				"NOP",
				"9",
				"G-F",
				"6-5",
				210
			],
			[
				"1642892",
				"Bennett Stirtz",
				"OKC",
				"14",
				"G",
				"6-4",
				180
			],
			[
				"1643016",
				"Bez Mbeng",
				"MIA",
				"21",
				"G",
				"6-4",
				185
			],
			[
				"1641731",
				"Bilal Coulibaly",
				"WAS",
				"0",
				"G",
				"6-7",
				195
			],
			[
				"1642396",
				"Blake Hinson",
				"UTA",
				"2",
				"F",
				"6-8",
				230
			],
			[
				"1626171",
				"Bobby Portis Jr.",
				"MIA",
				"95",
				"F",
				"6-9",
				250
			],
			[
				"203992",
				"Bogdan Bogdanović",
				"HOU",
				"31",
				"G",
				"6-5",
				225
			],
			[
				"1642881",
				"Bogoljub Marković",
				"MIL",
				"23",
				"F",
				"6-11",
				210
			],
			[
				"1630538",
				"Bones Hyland",
				"MIN",
				"8",
				"G",
				"6-2",
				169
			],
			[
				"1643634",
				"Boopie Miller",
				"DEN",
				null,
				"G",
				"6-1",
				173
			],
			[
				"1643552",
				"Braden Smith",
				"IND",
				"3",
				"G",
				"6-0",
				170
			],
			[
				"203078",
				"Bradley Beal",
				"LAC",
				"0",
				"G",
				"6-4",
				207
			],
			[
				"1642382",
				"Branden Carlson",
				"POR",
				"15",
				"C",
				"7-0",
				220
			],
			[
				"1641764",
				"Brandin Podziemski",
				"GSW",
				"2",
				"G",
				"6-4",
				205
			],
			[
				"1627742",
				"Brandon Ingram",
				"LAC",
				"3",
				"F",
				"6-8",
				190
			],
			[
				"1641706",
				"Brandon Miller",
				"CHA",
				"24",
				"F",
				"6-7",
				200
			],
			[
				"1630314",
				"Brandon Williams",
				"GSW",
				"12",
				"G",
				"6-1",
				190
			],
			[
				"1643415",
				"Brayden Burries",
				"MIL",
				"0",
				"G",
				"6-4",
				205
			],
			[
				"1641729",
				"Brice Sensabaugh",
				"UTA",
				"28",
				"F",
				"6-6",
				235
			],
			[
				"1642355",
				"Bronny James",
				"LAL",
				"9",
				"G",
				"6-2",
				210
			],
			[
				"201572",
				"Brook Lopez",
				"LAC",
				"11",
				"C",
				"7-1",
				282
			],
			[
				"1642964",
				"Brooks Barnhizer",
				"OKC",
				"23",
				"G",
				"6-5",
				230
			],
			[
				"1643570",
				"Bruce Thornton",
				"HOU",
				null,
				"G",
				"6-2",
				215
			],
			[
				"1643624",
				"Bryce Hopkins",
				"DEN",
				null,
				null,
				null,
				null
			],
			[
				"1631121",
				"Bryce McGowens",
				"NOP",
				"11",
				"G",
				"6-6",
				190
			],
			[
				"1642267",
				"Bub Carrington",
				"WAS",
				"7",
				"G",
				"6-4",
				190
			],
			[
				"1627741",
				"Buddy Hield",
				"CHA",
				"8",
				"G",
				"6-4",
				220
			],
			[
				"1630595",
				"Cade Cunningham",
				"DET",
				"2",
				"G",
				"6-6",
				220
			],
			[
				"1631216",
				"Caleb Houstan",
				"NOP",
				"33",
				"G",
				"6-8",
				205
			],
			[
				"1631126",
				"Caleb Love",
				"PHI",
				"2",
				"G",
				"6-3",
				212
			],
			[
				"1628997",
				"Caleb Martin",
				"DAL",
				"16",
				"F",
				"6-5",
				205
			],
			[
				"1643410",
				"Caleb Wilson",
				"CHI",
				"8",
				"F",
				"6-10",
				215
			],
			[
				"1642353",
				"Cam Christie",
				"LAC",
				"24",
				"G",
				"6-5",
				190
			],
			[
				"1642285",
				"Cam Spencer",
				"MEM",
				"24",
				"G",
				"6-3",
				205
			],
			[
				"1641715",
				"Cam Whitmore",
				"DEN",
				"1",
				"F",
				"6-6",
				230
			],
			[
				"1643409",
				"Cameron Boozer",
				"MEM",
				"27",
				"F",
				"6-10",
				250
			],
			[
				"1643418",
				"Cameron Carr",
				"LAL",
				"43",
				"G",
				"6-5",
				175
			],
			[
				"1629661",
				"Cameron Johnson",
				"DEN",
				"23",
				"F",
				"6-8",
				210
			],
			[
				"1627747",
				"Caris LeVert",
				"MIL",
				"8",
				"G",
				"6-7",
				205
			],
			[
				"1642868",
				"Carter Bryant",
				"SAS",
				"11",
				"F",
				"6-6",
				220
			],
			[
				"1641717",
				"Cason Wallace",
				"OKC",
				"22",
				"G",
				"6-3",
				195
			],
			[
				"1642907",
				"Cedric Coward",
				"MEM",
				"23",
				"G",
				"6-5",
				206
			],
			[
				"1643052",
				"Chaney Johnson",
				"BKN",
				"31",
				"G-F",
				"6-7",
				220
			],
			[
				"1629646",
				"Charles Bassey",
				"GSW",
				"28",
				"C-F",
				"6-10",
				230
			],
			[
				"1643732",
				"Chase Ross",
				"LAL",
				null,
				null,
				null,
				null
			],
			[
				"1642404",
				"Chaz Lanier",
				"DET",
				"20",
				"G",
				"6-3",
				206
			],
			[
				"1631096",
				"Chet Holmgren",
				"OKC",
				"7",
				"C-F",
				"7-1",
				208
			],
			[
				"1643416",
				"Chris Cenac Jr.",
				"BOS",
				"12",
				"F",
				"6-11",
				240
			],
			[
				"1643024",
				"Chris Mañon",
				"LAL",
				"30",
				"G",
				"6-4",
				209
			],
			[
				"1642959",
				"Chris Youngblood",
				"POR",
				"3",
				"G",
				"6-4",
				null
			],
			[
				"1643515",
				"Christian Anderson",
				"CHA",
				"5",
				"G",
				"6-0",
				165
			],
			[
				"1631128",
				"Christian Braun",
				"DEN",
				"0",
				"G",
				"6-6",
				220
			],
			[
				"1631132",
				"Christian Koloko",
				"NOP",
				"35",
				"C",
				"6-11",
				225
			],
			[
				"1642935",
				"Chucky Hepburn",
				"TOR",
				"24",
				"G",
				"6-0",
				190
			],
			[
				"1643047",
				"CJ Huntley",
				"PHX",
				"22",
				"F",
				"6-11",
				230
			],
			[
				"203468",
				"CJ McCollum",
				"ATL",
				"3",
				"G",
				"6-3",
				190
			],
			[
				"203991",
				"Clint Capela",
				"HOU",
				"30",
				"C",
				"6-10",
				256
			],
			[
				"1629632",
				"Coby White",
				"CHA",
				"3",
				"G",
				"6-4",
				210
			],
			[
				"1642262",
				"Cody Williams",
				"MIN",
				"9",
				"F",
				"6-8",
				190
			],
			[
				"1630658",
				"Colin Castleton",
				"ORL",
				"14",
				"C",
				"6-10",
				250
			],
			[
				"1631221",
				"Collin Gillespie",
				"PHX",
				"12",
				"G",
				"6-1",
				195
			],
			[
				"1642867",
				"Collin Murray-Boyles",
				"TOR",
				"30",
				"F",
				"6-7",
				245
			],
			[
				"1629012",
				"Collin Sexton",
				"LAL",
				"10",
				"G",
				"6-3",
				190
			],
			[
				"1642843",
				"Cooper Flagg",
				"DAL",
				"32",
				"F",
				"6-9",
				205
			],
			[
				"1643710",
				"Corey Camper",
				"PHX",
				null,
				null,
				null,
				null
			],
			[
				"1630557",
				"Corey Kispert",
				"ATL",
				"24",
				"F",
				"6-6",
				224
			],
			[
				"1642504",
				"Cormac Ryan",
				"MIL",
				"30",
				"G",
				"6-5",
				205
			],
			[
				"1641854",
				"Craig Porter Jr.",
				"CLE",
				"9",
				"G",
				"6-1",
				180
			],
			[
				"1643754",
				"Cristoph Tilly",
				"OKC",
				null,
				null,
				null,
				null
			],
			[
				"1626156",
				"D'Angelo Russell",
				"MEM",
				"5",
				"G",
				"6-3",
				193
			],
			[
				"1631342",
				"Daeqwon Plowden",
				"SAC",
				"29",
				"G-F",
				"6-4",
				216
			],
			[
				"1643517",
				"Dailyn Swain",
				"CHI",
				"5",
				"F",
				"6-7",
				220
			],
			[
				"1631207",
				"Dalen Terry",
				"GSW",
				"21",
				"F",
				"6-6",
				210
			],
			[
				"1642261",
				"Dalton Knecht",
				"LAL",
				"4",
				"F",
				"6-6",
				215
			],
			[
				"203081",
				"Damian Lillard",
				"POR",
				"0",
				"G",
				"6-2",
				200
			],
			[
				"1629655",
				"Daniel Gafford",
				"DAL",
				"21",
				"F-C",
				"6-10",
				265
			],
			[
				"1642450",
				"Daniss Jenkins",
				"DET",
				"24",
				"G",
				"6-4",
				165
			],
			[
				"1642874",
				"Danny Wolf",
				"BKN",
				"2",
				"F",
				"6-11",
				250
			],
			[
				"1643411",
				"Darius Acuff Jr.",
				"SAC",
				"5",
				"G",
				"6-2",
				190
			],
			[
				"1629636",
				"Darius Garland",
				"LAC",
				"10",
				"G",
				"6-1",
				192
			],
			[
				"1641747",
				"DaRon Holmes II",
				"DEN",
				"14",
				"F",
				"6-9",
				225
			],
			[
				"1643408",
				"Darryn Peterson",
				"UTA",
				"22",
				"G",
				"6-6",
				205
			],
			[
				"1642357",
				"David Jones Garcia",
				"SAS",
				"25",
				"G",
				"6-4",
				210
			],
			[
				"1630558",
				"Davion Mitchell",
				"MIA",
				"2",
				"G",
				"6-0",
				202
			],
			[
				"1630549",
				"Day'Ron Sharpe",
				"BKN",
				"20",
				"C",
				"6-10",
				265
			],
			[
				"1628368",
				"De'Aaron Fox",
				"SAS",
				"4",
				"G",
				"6-3",
				185
			],
			[
				"1629631",
				"De'Andre Hunter",
				"SAC",
				"15",
				"F-G",
				"6-7",
				221
			],
			[
				"1629001",
				"De'Anthony Melton",
				"GSW",
				"8",
				"G",
				"6-2",
				200
			],
			[
				"1629731",
				"Dean Wade",
				"PHI",
				"32",
				"F-C",
				"6-9",
				228
			],
			[
				"1629028",
				"Deandre Ayton",
				"WAS",
				"5",
				"C",
				"7-0",
				252
			],
			[
				"201599",
				"DeAndre Jordan",
				"NOP",
				"6",
				"C",
				"6-11",
				265
			],
			[
				"1627749",
				"Dejounte Murray",
				"NOP",
				"5",
				"G",
				"6-4",
				180
			],
			[
				"201942",
				"DeMar DeRozan",
				"DEN",
				"10",
				"G-F",
				"6-6",
				220
			],
			[
				"1630166",
				"Deni Avdija",
				"POR",
				"8",
				"F",
				"6-8",
				228
			],
			[
				"203471",
				"Dennis Schröder",
				"CHA",
				"8",
				"G",
				"6-1",
				175
			],
			[
				"1641726",
				"Dereck Lively II",
				"DAL",
				"2",
				"C",
				"7-1",
				230
			],
			[
				"1642852",
				"Derik Queen",
				"NOP",
				"22",
				"C",
				"6-9",
				250
			],
			[
				"1627884",
				"Derrick Jones Jr.",
				"LAC",
				"5",
				"F",
				"6-6",
				210
			],
			[
				"1628401",
				"Derrick White",
				"BOS",
				"9",
				"G",
				"6-4",
				190
			],
			[
				"1630217",
				"Desmond Bane",
				"ORL",
				"3",
				"G",
				"6-6",
				215
			],
			[
				"1626164",
				"Devin Booker",
				"PHX",
				"15",
				"G",
				"6-5",
				206
			],
			[
				"1642269",
				"Devin Carter",
				"BOS",
				"22",
				"G",
				"6-2",
				195
			],
			[
				"1630170",
				"Devin Vassell",
				"SAS",
				"24",
				"G-F",
				"6-5",
				200
			],
			[
				"1628415",
				"Dillon Brooks",
				"PHX",
				"3",
				"G-F",
				"6-7",
				225
			],
			[
				"1641794",
				"Dillon Jones",
				"PHI",
				null,
				"F",
				"6-5",
				235
			],
			[
				"1641759",
				"Dillon Mitchell",
				"BOS",
				null,
				"F",
				"6-8",
				205
			],
			[
				"1627734",
				"Domantas Sabonis",
				"SAC",
				"11",
				"F-C",
				"6-10",
				240
			],
			[
				"1631230",
				"Dominick Barlow",
				"PHI",
				"25",
				"F",
				"6-9",
				224
			],
			[
				"1642270",
				"Donovan Clingan",
				"POR",
				"23",
				"C",
				"7-2",
				280
			],
			[
				"1628378",
				"Donovan Mitchell",
				"CLE",
				"45",
				"G",
				"6-2",
				215
			],
			[
				"1628978",
				"Donte DiVincenzo",
				"MIN",
				"0",
				"G",
				"6-4",
				203
			],
			[
				"1627827",
				"Dorian Finney-Smith",
				"ATL",
				"2",
				"F",
				"6-7",
				220
			],
			[
				"1642962",
				"Drake Powell",
				"BKN",
				"4",
				"G-F",
				"6-5",
				195
			],
			[
				"203110",
				"Draymond Green",
				"GSW",
				"23",
				"F",
				"6-6",
				230
			],
			[
				"1629234",
				"Drew Eubanks",
				"NYK",
				"19",
				"F-C",
				"6-10",
				245
			],
			[
				"1630696",
				"Dru Smith",
				"MIA",
				"12",
				"G",
				"6-2",
				203
			],
			[
				"1643575",
				"Duke Miles",
				"PHI",
				null,
				"G",
				"6-2",
				175
			],
			[
				"1629130",
				"Duncan Robinson",
				"DET",
				"55",
				"F",
				"6-7",
				215
			],
			[
				"1642928",
				"Dylan Cardwell",
				"SAC",
				"32",
				"C",
				"6-10",
				255
			],
			[
				"1642844",
				"Dylan Harper",
				"SAS",
				"2",
				"G",
				"6-5",
				215
			],
			[
				"1630700",
				"Dyson Daniels",
				"ATL",
				"5",
				"G",
				"6-7",
				199
			],
			[
				"1643536",
				"Ebuka Okorie",
				"DET",
				null,
				"G",
				"6-2",
				185
			],
			[
				"1642856",
				"Egor Dëmin",
				"BKN",
				"8",
				"G",
				"6-8",
				200
			],
			[
				"203901",
				"Elfrid Payton",
				"SAC",
				"4",
				"G",
				"6-3",
				195
			],
			[
				"1641989",
				"Elijah Harkless",
				"DET",
				"16",
				"G",
				"6-3",
				195
			],
			[
				"1643567",
				"Emanuel Sharp",
				"SAC",
				"34",
				"G",
				"6-3",
				210
			],
			[
				"1642402",
				"Enrique Freeman",
				"MIN",
				"25",
				"F",
				"6-9",
				220
			],
			[
				"1643640",
				"Ernest Udeh, Jr.",
				"CLE",
				"39",
				"C",
				"6-11",
				266
			],
			[
				"1630596",
				"Evan Mobley",
				"CLE",
				"4",
				"C",
				"6-11",
				215
			],
			[
				"1643590",
				"Felix Okpara",
				"WAS",
				null,
				"C",
				"6-11",
				235
			],
			[
				"1630532",
				"Franz Wagner",
				"ORL",
				"22",
				"F",
				"6-10",
				220
			],
			[
				"1627832",
				"Fred VanVleet",
				"HOU",
				"5",
				"G",
				"6-0",
				197
			],
			[
				"203914",
				"Gary Harris",
				"DET",
				"11",
				"G",
				"6-4",
				210
			],
			[
				"1627780",
				"Gary Payton II",
				"GSW",
				"0",
				"G",
				"6-2",
				195
			],
			[
				"1629018",
				"Gary Trent Jr.",
				"MIL",
				"5",
				"G",
				"6-5",
				204
			],
			[
				"1627777",
				"Georges Niang",
				"GSW",
				"32",
				"F",
				"6-6",
				230
			],
			[
				"1641713",
				"GG Jackson",
				"MEM",
				"45",
				"F",
				"6-9",
				210
			],
			[
				"203507",
				"Giannis Antetokounmpo",
				"MIA",
				"7",
				"F",
				"6-11",
				243
			],
			[
				"1629048",
				"Goga Bitadze",
				"ORL",
				"35",
				"C-F",
				"6-11",
				250
			],
			[
				"1641711",
				"Gradey Dick",
				"LAC",
				"1",
				"G-F",
				"6-7",
				200
			],
			[
				"1643633",
				"Graham Ike",
				"GSW",
				null,
				null,
				null,
				null
			],
			[
				"1641761",
				"Grant Nelson",
				"BKN",
				"16",
				"F",
				"7-0",
				215
			],
			[
				"1629684",
				"Grant Williams",
				"CHA",
				"2",
				"F",
				"6-7",
				236
			],
			[
				"1628960",
				"Grayson Allen",
				"CHA",
				"8",
				"G",
				"6-3",
				198
			],
			[
				"1630611",
				"Gui Santos",
				"GSW",
				"15",
				"F",
				"6-7",
				185
			],
			[
				"1643419",
				"Hannes Steinbach",
				"CHA",
				"22",
				"F",
				"6-11",
				null
			],
			[
				"203084",
				"Harrison Barnes",
				"SAS",
				"40",
				"F",
				"6-7",
				225
			],
			[
				"1631127",
				"Harrison Ingram",
				"UTA",
				"55",
				"F",
				"6-5",
				230
			],
			[
				"1629312",
				"Haywood Highsmith",
				"PHX",
				"7",
				"F",
				"6-5",
				220
			],
			[
				"1643539",
				"Henri Veesaar",
				"ATL",
				"13",
				"C",
				"7-0",
				225
			],
			[
				"1630529",
				"Herbert Jones",
				"NOP",
				"2",
				"F",
				"6-7",
				206
			],
			[
				"1643744",
				"Houston Mallette",
				"CHI",
				null,
				null,
				null,
				null
			],
			[
				"1642864",
				"Hugo González",
				"BOS",
				"28",
				"G",
				"6-6",
				200
			],
			[
				"1630193",
				"Immanuel Quickley",
				"TOR",
				"5",
				"G",
				"6-2",
				190
			],
			[
				"1642403",
				"Isaac Jones",
				"DET",
				"3",
				"F",
				"6-8",
				245
			],
			[
				"1643724",
				"Isaac McKneely",
				"ATL",
				null,
				null,
				null,
				null
			],
			[
				"1630171",
				"Isaac Okoro",
				"CHI",
				"35",
				"F-G",
				"6-4",
				225
			],
			[
				"1642268",
				"Isaiah Collier",
				"UTA",
				"8",
				"G",
				"6-4",
				210
			],
			[
				"1642384",
				"Isaiah Crawford",
				"HOU",
				"27",
				"F",
				"6-6",
				220
			],
			[
				"1642912",
				"Isaiah Evans",
				"MIN",
				"33",
				"F",
				"6-6",
				175
			],
			[
				"1628392",
				"Isaiah Hartenstein",
				"OKC",
				"55",
				"C-F",
				"7-0",
				250
			],
			[
				"1630543",
				"Isaiah Jackson",
				"LAC",
				"23",
				"F",
				"6-8",
				205
			],
			[
				"1630198",
				"Isaiah Joe",
				"DET",
				"11",
				"G",
				"6-4",
				165
			],
			[
				"1630191",
				"Isaiah Stewart",
				"MEM",
				"28",
				"F-C",
				"6-8",
				250
			],
			[
				"1627826",
				"Ivica Zubac",
				"IND",
				"40",
				"C",
				"7-0",
				240
			],
			[
				"1643593",
				"Izaiyah Nelson",
				"ORL",
				"25",
				"F",
				"6-10",
				218
			],
			[
				"1643727",
				"J'Vonne Hadley",
				"MIA",
				null,
				null,
				null,
				null
			],
			[
				"1629630",
				"Ja Morant",
				"POR",
				"12",
				"G",
				"6-2",
				174
			],
			[
				"1642266",
				"Ja'Kobe Walter",
				"TOR",
				"14",
				"G",
				"6-4",
				180
			],
			[
				"1643551",
				"Ja'Kobi Gillespie",
				"SAS",
				null,
				"G",
				"6-1",
				186
			],
			[
				"1631095",
				"Jabari Smith Jr.",
				"HOU",
				"10",
				"F",
				"6-11",
				220
			],
			[
				"1631133",
				"Jabari Walker",
				"PHI",
				"33",
				"F",
				"6-7",
				237
			],
			[
				"1643558",
				"Jaden Bradley",
				"TOR",
				null,
				"G",
				"6-3",
				200
			],
			[
				"1630702",
				"Jaden Hardy",
				"LAL",
				"7",
				"G",
				"6-3",
				198
			],
			[
				"1630183",
				"Jaden McDaniels",
				"MIN",
				"3",
				"F",
				"6-9",
				185
			],
			[
				"1630256",
				"Jae'Sean Tate",
				"HOU",
				"8",
				"F",
				"6-4",
				230
			],
			[
				"1642942",
				"Jahmai Mashack",
				"MEM",
				null,
				"G",
				"6-4",
				203
			],
			[
				"1631170",
				"Jaime Jaquez Jr.",
				"MIL",
				"24",
				"G",
				"6-6",
				225
			],
			[
				"1631222",
				"Jake LaRavia",
				"LAL",
				"12",
				"F",
				"6-7",
				235
			],
			[
				"1641868",
				"Jake Stephens",
				"MIL",
				null,
				"C",
				"6-11",
				270
			],
			[
				"1627751",
				"Jakob Poeltl",
				"TOR",
				"19",
				"C",
				"7-0",
				253
			],
			[
				"1628973",
				"Jalen Brunson",
				"NYK",
				"11",
				"G",
				"6-2",
				190
			],
			[
				"1630224",
				"Jalen Green",
				"PHX",
				"4",
				"G",
				"6-4",
				186
			],
			[
				"1630552",
				"Jalen Johnson",
				"ATL",
				"1",
				"F",
				"6-8",
				219
			],
			[
				"1629618",
				"Jalen Pickett",
				"LAC",
				"24",
				"G",
				"6-2",
				202
			],
			[
				"1641771",
				"Jalen Slawson",
				"IND",
				"18",
				"F",
				"6-7",
				215
			],
			[
				"1630188",
				"Jalen Smith",
				"CHI",
				"25",
				"F-C",
				"6-8",
				244
			],
			[
				"1630591",
				"Jalen Suggs",
				"ORL",
				"4",
				"G",
				"6-5",
				205
			],
			[
				"1631114",
				"Jalen Williams",
				"OKC",
				"8",
				"G-F",
				"6-5",
				211
			],
			[
				"1630592",
				"Jalen Wilson",
				"ATL",
				"22",
				"F",
				"6-6",
				220
			],
			[
				"1631288",
				"Jamal Cain",
				"ORL",
				"8",
				"F",
				"6-7",
				191
			],
			[
				"1627750",
				"Jamal Murray",
				"DEN",
				"27",
				"G",
				"6-4",
				215
			],
			[
				"1642347",
				"Jamal Shead",
				"TOR",
				"23",
				"G",
				"6-1",
				200
			],
			[
				"1631123",
				"Jamaree Bouyea",
				"PHX",
				"17",
				"G",
				"6-2",
				180
			],
			[
				"1642481",
				"Jamarion Sharp",
				"LAC",
				"33",
				"C",
				"7-5",
				235
			],
			[
				"1642392",
				"Jameer Nelson Jr.",
				"PHI",
				null,
				"G",
				"6-1",
				190
			],
			[
				"201935",
				"James Harden",
				"CLE",
				"1",
				"G",
				"6-5",
				220
			],
			[
				"201949",
				"James Johnson",
				"IND",
				"16",
				"F",
				"6-7",
				240
			],
			[
				"1630164",
				"James Wiseman",
				"NYK",
				"11",
				"C",
				"6-11",
				240
			],
			[
				"1642364",
				"Jamir Watkins",
				"WAS",
				"5",
				"F",
				"6-6",
				210
			],
			[
				"1642419",
				"Jamison Battle",
				"TOR",
				"77",
				"F",
				"6-7",
				220
			],
			[
				"1641716",
				"Jarace Walker",
				"IND",
				"5",
				"F",
				"6-7",
				235
			],
			[
				"1642272",
				"Jared McCain",
				"OKC",
				"3",
				"G",
				"6-3",
				195
			],
			[
				"1628991",
				"Jaren Jackson Jr.",
				"UTA",
				"20",
				"F-C",
				"6-10",
				242
			],
			[
				"1643555",
				"Jaron Pierre Jr.",
				"NOP",
				"10",
				"G",
				"6-5",
				210
			],
			[
				"1629020",
				"Jarred Vanderbilt",
				"LAL",
				"2",
				"F",
				"6-8",
				214
			],
			[
				"1628386",
				"Jarrett Allen",
				"CLE",
				"31",
				"C",
				"6-9",
				243
			],
			[
				"1642859",
				"Jase Richardson",
				"ORL",
				"11",
				"G",
				"6-1",
				180
			],
			[
				"1642914",
				"Javon Small",
				"MEM",
				"10",
				"G",
				"6-1",
				190
			],
			[
				"1629750",
				"Javonte Green",
				"DET",
				"31",
				"G",
				"6-5",
				205
			],
			[
				"1629637",
				"Jaxson Hayes",
				"UTA",
				"11",
				"C-F",
				"7-0",
				220
			],
			[
				"1630643",
				"Jay Huff",
				"IND",
				"32",
				"C",
				"7-1",
				240
			],
			[
				"1643070",
				"Jayden Nunn",
				"SAS",
				null,
				"G",
				"6-4",
				190
			],
			[
				"1643519",
				"Jayden Quaintance",
				"SAS",
				"22",
				"F",
				"6-10",
				255
			],
			[
				"1627759",
				"Jaylen Brown",
				"PHI",
				"7",
				"G-F",
				"6-6",
				223
			],
			[
				"1641740",
				"Jaylen Clark",
				"MIN",
				"7",
				"G",
				"6-5",
				205
			],
			[
				"1642377",
				"Jaylen Wells",
				"MEM",
				"0",
				"F",
				"6-7",
				null
			],
			[
				"1643637",
				"Jaylin Sellers",
				"CHI",
				null,
				null,
				null,
				null
			],
			[
				"1631119",
				"Jaylin Williams",
				"OKC",
				"6",
				"F",
				"6-9",
				240
			],
			[
				"1642281",
				"Jaylon Tyson",
				"CLE",
				"20",
				"G-F",
				"6-6",
				215
			],
			[
				"1643257",
				"Jayson Kent",
				"POR",
				null,
				"F",
				"6-8",
				215
			],
			[
				"1628369",
				"Jayson Tatum",
				"BOS",
				"0",
				"F-G",
				"6-8",
				210
			],
			[
				"203924",
				"Jerami Grant",
				"MEM",
				"9",
				"F",
				"6-7",
				213
			],
			[
				"1642847",
				"Jeremiah Fears",
				"NOP",
				"0",
				"G",
				"6-3",
				190
			],
			[
				"1631110",
				"Jeremy Sochan",
				"POR",
				"20",
				"F",
				"6-8",
				230
			],
			[
				"1630579",
				"Jericho Sims",
				"MIL",
				"00",
				"C",
				"6-10",
				250
			],
			[
				"1641724",
				"Jett Howard",
				"DAL",
				"13",
				"G",
				"6-8",
				215
			],
			[
				"1628975",
				"Jevon Carter",
				"ORL",
				"2",
				"G",
				"6-0",
				190
			],
			[
				"202710",
				"Jimmy Butler III",
				"GSW",
				"10",
				"F",
				"6-6",
				230
			],
			[
				"1642866",
				"Joan Beringer",
				"MIN",
				"19",
				"F",
				"6-11",
				230
			],
			[
				"1629111",
				"Jock Landale",
				"ATL",
				"31",
				"C",
				"6-11",
				255
			],
			[
				"203954",
				"Joel Embiid",
				"PHI",
				"21",
				"C-F",
				"7-0",
				270
			],
			[
				"1631219",
				"John Butler Jr.",
				"MIL",
				"19",
				"F",
				"7-0",
				220
			],
			[
				"1643655",
				"John Camden",
				"PHX",
				null,
				"F",
				"6-8",
				208
			],
			[
				"1628381",
				"John Collins",
				"DET",
				"20",
				"F-C",
				"6-9",
				226
			],
			[
				"1629723",
				"John Konchar",
				"NYK",
				"55",
				"G",
				"6-5",
				210
			],
			[
				"1642967",
				"John Poulakidas",
				"DAL",
				"1",
				"G",
				"6-6",
				205
			],
			[
				"1642910",
				"John Tonje",
				"POR",
				"8",
				"G",
				"6-4",
				218
			],
			[
				"1641780",
				"Johni Broome",
				"LAC",
				"22",
				"F",
				"6-9",
				244
			],
			[
				"1642277",
				"Johnny Furphy",
				"IND",
				"12",
				"G",
				"6-8",
				200
			],
			[
				"1628371",
				"Jonathan Isaac",
				"ORL",
				"1",
				"F",
				"6-10",
				230
			],
			[
				"1630228",
				"Jonathan Kuminga",
				"MIN",
				"24",
				"F",
				"6-7",
				225
			],
			[
				"1642367",
				"Jonathan Mogbo",
				"SAC",
				"2",
				"F",
				"6-9",
				225
			],
			[
				"203903",
				"Jordan Clarkson",
				"NYK",
				"00",
				"G",
				"6-5",
				194
			],
			[
				"1630692",
				"Jordan Goodwin",
				"PHX",
				"23",
				"G",
				"6-3",
				215
			],
			[
				"1641722",
				"Jordan Hawkins",
				"MEM",
				"24",
				"G",
				"6-5",
				190
			],
			[
				"1629162",
				"Jordan McLaughlin",
				"SAS",
				"0",
				"G",
				"5-11",
				185
			],
			[
				"1641757",
				"Jordan Miller",
				"LAC",
				"22",
				"G",
				"6-5",
				194
			],
			[
				"1629673",
				"Jordan Poole",
				"NOP",
				"3",
				"G",
				"6-4",
				194
			],
			[
				"1643740",
				"Jordan Riley",
				"DET",
				null,
				null,
				null,
				null
			],
			[
				"1641775",
				"Jordan Walsh",
				"BOS",
				"27",
				"G",
				"6-6",
				205
			],
			[
				"1630631",
				"Jose Alvarado",
				"NYK",
				"5",
				"G",
				"6-0",
				179
			],
			[
				"1643717",
				"Josh Dix",
				"OKC",
				null,
				null,
				null,
				null
			],
			[
				"1630581",
				"Josh Giddey",
				"CHI",
				"3",
				"G",
				"6-7",
				214
			],
			[
				"1630182",
				"Josh Green",
				"UTA",
				"10",
				"G",
				"6-6",
				200
			],
			[
				"1628404",
				"Josh Hart",
				"NYK",
				"3",
				"G",
				"6-5",
				215
			],
			[
				"1631169",
				"Josh Minott",
				"BKN",
				"00",
				"F",
				"6-8",
				205
			],
			[
				"1629006",
				"Josh Okogie",
				"UTA",
				"20",
				"G",
				"6-4",
				213
			],
			[
				"1643538",
				"Joshua Jefferson",
				"BKN",
				"9",
				"F",
				"6-9",
				240
			],
			[
				"201950",
				"Jrue Holiday",
				"POR",
				"5",
				"G",
				"6-4",
				220
			],
			[
				"1630577",
				"Julian Champagnie",
				"SAS",
				"30",
				"F",
				"6-7",
				217
			],
			[
				"1641763",
				"Julian Phillips",
				"HOU",
				"4",
				"F",
				"6-6",
				201
			],
			[
				"1631124",
				"Julian Strawther",
				"DEN",
				"3",
				"G",
				"6-6",
				205
			],
			[
				"203944",
				"Julius Randle",
				"BKN",
				"30",
				"F-C",
				"6-9",
				250
			],
			[
				"1630551",
				"Justin Champagnie",
				"WAS",
				"9",
				"G-F",
				"6-6",
				206
			],
			[
				"1642348",
				"Justin Edwards",
				"PHI",
				"11",
				"F",
				"6-7",
				217
			],
			[
				"203994",
				"Jusuf Nurkić",
				"UTA",
				"30",
				"C",
				"6-11",
				290
			],
			[
				"1642880",
				"Kam Jones",
				"MIL",
				"7",
				"G",
				"6-4",
				200
			],
			[
				"1643510",
				"Karim Lopez",
				"MEM",
				"35",
				"F",
				"6-8",
				210
			],
			[
				"1626157",
				"Karl-Anthony Towns",
				"NYK",
				"32",
				"C-F",
				"7-0",
				248
			],
			[
				"1631255",
				"Karlo Matković",
				"NOP",
				"17",
				"F-C",
				"6-10",
				231
			],
			[
				"1642857",
				"Kasparas Jakučionis",
				"MIL",
				"25",
				"G",
				"6-5",
				200
			],
			[
				"202695",
				"Kawhi Leonard",
				"TOR",
				"2",
				"F",
				"6-6",
				225
			],
			[
				"1643413",
				"Keaton Wagler",
				"LAC",
				"1",
				"G",
				"6-6",
				175
			],
			[
				"1643627",
				"Keba Keita",
				"IND",
				null,
				"C",
				"6-8",
				235
			],
			[
				"1631099",
				"Keegan Murray",
				"SAC",
				"13",
				"F",
				"6-8",
				225
			],
			[
				"1642276",
				"Kel'el Ware",
				"MIL",
				"9",
				"C",
				"7-0",
				230
			],
			[
				"1629640",
				"Keldon Johnson",
				"SAS",
				"3",
				"F-G",
				"6-6",
				220
			],
			[
				"1626162",
				"Kelly Oubre Jr.",
				"IND",
				"10",
				"F-G",
				"6-8",
				210
			],
			[
				"1629026",
				"Kenrich Williams",
				"OKC",
				"34",
				"G-F",
				"6-7",
				210
			],
			[
				"203484",
				"Kentavious Caldwell-Pope",
				"PHI",
				"3",
				"G",
				"6-5",
				204
			],
			[
				"1631165",
				"Keon Ellis",
				"BKN",
				"14",
				"G",
				"6-4",
				175
			],
			[
				"1642352",
				"Keshad Johnson",
				"MIA",
				"16",
				"F",
				"6-6",
				225
			],
			[
				"1643564",
				"KeShawn Murphy",
				"WAS",
				null,
				"F",
				"6-10",
				230
			],
			[
				"1642933",
				"Keshon Gilbert",
				"ATL",
				null,
				"G",
				"6-4",
				200
			],
			[
				"201142",
				"Kevin Durant",
				"HOU",
				"7",
				"F",
				"6-11",
				240
			],
			[
				"1628989",
				"Kevin Huerter",
				"DET",
				"27",
				"G-F",
				"6-6",
				190
			],
			[
				"1629645",
				"Kevin Porter Jr.",
				"MIL",
				"7",
				"G-F",
				"6-5",
				203
			],
			[
				"1626172",
				"Kevon Looney",
				"LAL",
				"55",
				"F",
				"6-9",
				222
			],
			[
				"1643394",
				"Keylan Boone",
				"POR",
				null,
				"F",
				"6-8",
				200
			],
			[
				"1641718",
				"Keyonte George",
				"UTA",
				"3",
				"G",
				"6-4",
				185
			],
			[
				"1631215",
				"Khalifa Diop",
				"CLE",
				"18",
				"C",
				"6-11",
				231
			],
			[
				"1642863",
				"Khaman Maluach",
				"PHX",
				"10",
				"C",
				"7-1",
				250
			],
			[
				"203114",
				"Khris Middleton",
				"WAS",
				"20",
				"F",
				"6-7",
				222
			],
			[
				"1643412",
				"Kingston Flemings",
				"ATL",
				"4",
				"G",
				"6-4",
				190
			],
			[
				"1642354",
				"KJ Simpson",
				"DEN",
				"25",
				"G",
				"6-2",
				189
			],
			[
				"202691",
				"Klay Thompson",
				"MIA",
				"11",
				"G",
				"6-5",
				220
			],
			[
				"1643520",
				"Koa Peat",
				"PHX",
				"18",
				"F",
				"6-8",
				235
			],
			[
				"1641738",
				"Kobe Brown",
				"IND",
				"24",
				"F",
				"6-7",
				250
			],
			[
				"1641723",
				"Kobe Bufkin",
				"NOP",
				"4",
				"G",
				"6-4",
				195
			],
			[
				"1642920",
				"Kobe Sanders",
				"LAC",
				"4",
				"G",
				"6-8",
				207
			],
			[
				"1642886",
				"Koby Brea",
				"PHX",
				"14",
				"G",
				"6-5",
				215
			],
			[
				"1642851",
				"Kon Knueppel",
				"CHA",
				"7",
				"G-F",
				"6-6",
				215
			],
			[
				"1627739",
				"Kris Dunn",
				"LAC",
				"8",
				"G",
				"6-3",
				205
			],
			[
				"1631200",
				"Kris Murray",
				"MEM",
				"24",
				"F",
				"6-8",
				218
			],
			[
				"204001",
				"Kristaps Porziņģis",
				"GSW",
				"7",
				"F-C",
				"7-2",
				240
			],
			[
				"1643573",
				"Kylan Boswell",
				"CHA",
				null,
				"G",
				"6-2",
				200
			],
			[
				"203937",
				"Kyle Anderson",
				"TOR",
				"12",
				"F-G",
				"6-8",
				230
			],
			[
				"1642271",
				"Kyle Filipowski",
				"UTA",
				"2",
				"C",
				"6-11",
				250
			],
			[
				"1628398",
				"Kyle Kuzma",
				"MIL",
				"18",
				"F",
				"6-8",
				221
			],
			[
				"202681",
				"Kyrie Irving",
				"DAL",
				"11",
				"G",
				"6-2",
				195
			],
			[
				"1642273",
				"Kyshawn George",
				"WAS",
				"18",
				"F",
				"6-8",
				200
			],
			[
				"1642889",
				"Labaron Philon",
				"PHI",
				"00",
				"G",
				"6-4",
				177
			],
			[
				"1630163",
				"LaMelo Ball",
				"MIN",
				"1",
				"G",
				"6-7",
				180
			],
			[
				"1629013",
				"Landry Shamet",
				"NYK",
				"44",
				"G",
				"6-5",
				190
			],
			[
				"1626204",
				"Larry Nance Jr.",
				"IND",
				"22",
				"F-C",
				"6-6",
				245
			],
			[
				"1628374",
				"Lauri Markkanen",
				"UTA",
				"23",
				"F-C",
				"7-1",
				240
			],
			[
				"2544",
				"LeBron James",
				"PHI",
				"23",
				"F",
				"6-9",
				250
			],
			[
				"1631159",
				"Leonard Miller",
				"CHI",
				"11",
				"F",
				"6-10",
				220
			],
			[
				"1642862",
				"Liam McNeeley",
				"CHA",
				"33",
				"F",
				"6-7",
				210
			],
			[
				"1643018",
				"LJ Cryer",
				"GSW",
				"18",
				"G",
				"6-0",
				null
			],
			[
				"1629022",
				"Lonnie Walker IV",
				"DEN",
				"16",
				"G-F",
				"6-4",
				204
			],
			[
				"1629652",
				"Luguentz Dort",
				"ATL",
				"5",
				"G",
				"6-4",
				220
			],
			[
				"1629029",
				"Luka Dončić",
				"LAL",
				"77",
				"F-G",
				"6-8",
				230
			],
			[
				"1630568",
				"Luka Garza",
				"BOS",
				"52",
				"C",
				"6-10",
				243
			],
			[
				"1628379",
				"Luke Kennard",
				"PHX",
				"10",
				"G",
				"6-5",
				206
			],
			[
				"1628436",
				"Luke Kornet",
				"SAS",
				"7",
				"C-F",
				"7-1",
				250
			],
			[
				"1641869",
				"Malachi Smith",
				"TOR",
				"18",
				"G",
				"6-4",
				205
			],
			[
				"1631103",
				"Malaki Branham",
				"ORL",
				"12",
				"F",
				"6-4",
				180
			],
			[
				"1642502",
				"Malevy Leons",
				"GSW",
				"33",
				"F",
				"6-9",
				210
			],
			[
				"1643738",
				"Malik Dia",
				"NOP",
				"8",
				"F",
				"6-9",
				250
			],
			[
				"1628370",
				"Malik Monk",
				"SAC",
				"0",
				"G",
				"6-3",
				200
			],
			[
				"1643576",
				"Maliq Brown",
				"SAS",
				null,
				"F",
				"6-9",
				225
			],
			[
				"1631204",
				"Marcus Sasser",
				"DAL",
				"8",
				"G",
				"6-1",
				195
			],
			[
				"203935",
				"Marcus Smart",
				"HOU",
				"36",
				"G",
				"6-3",
				220
			],
			[
				"1626209",
				"Mario Hezonja",
				"CLE",
				"33",
				"F-G",
				"6-8",
				220
			],
			[
				"1642378",
				"Mark Armstrong",
				"POR",
				null,
				"G",
				"6-2",
				180
			],
			[
				"1631109",
				"Mark Williams",
				"PHX",
				"15",
				"C",
				"7-1",
				240
			],
			[
				"1628963",
				"Marvin Bagley III",
				"DEN",
				"35",
				"F",
				"6-10",
				235
			],
			[
				"1641824",
				"Matas Buzelis",
				"CHI",
				"14",
				"F",
				"6-8",
				196
			],
			[
				"1629680",
				"Matisse Thybulle",
				"LAL",
				"4",
				"G-F",
				"6-5",
				202
			],
			[
				"1631108",
				"Max Christie",
				"DAL",
				"0",
				"G",
				"6-5",
				190
			],
			[
				"1629622",
				"Max Strus",
				"LAC",
				"2",
				"G-F",
				"6-5",
				215
			],
			[
				"1642875",
				"Maxime Raynaud",
				"SAC",
				"42",
				"C",
				"7-1",
				250
			],
			[
				"1641800",
				"Meechie Johnson",
				"LAL",
				null,
				"G",
				"6-2",
				180
			],
			[
				"1643509",
				"Meleek Thomas",
				"CLE",
				"15",
				"G",
				"6-5",
				185
			],
			[
				"1642877",
				"Micah Peavy",
				"MEM",
				"14",
				"G-F",
				"6-7",
				215
			],
			[
				"1630695",
				"Micah Potter",
				"POR",
				"11",
				"C",
				"6-9",
				248
			],
			[
				"1642369",
				"Michael Ajayi",
				"CHA",
				null,
				"G",
				"6-7",
				235
			],
			[
				"1629008",
				"Michael Porter Jr.",
				"BKN",
				"17",
				"F",
				"6-10",
				218
			],
			[
				"1628969",
				"Mikal Bridges",
				"NYK",
				"25",
				"G-F",
				"6-6",
				209
			],
			[
				"201144",
				"Mike Conley",
				"BOS",
				"44",
				"G",
				"6-1",
				175
			],
			[
				"1643414",
				"Mikel Brown Jr.",
				"BKN",
				"0",
				"G",
				"6-5",
				190
			],
			[
				"1643709",
				"Miles Barnstable",
				"SAS",
				null,
				"G",
				"6-2",
				180
			],
			[
				"1628970",
				"Miles Bridges",
				"PHX",
				"0",
				"F",
				"6-7",
				225
			],
			[
				"1630540",
				"Miles McBride",
				"NYK",
				"2",
				"G",
				"6-2",
				195
			],
			[
				"1642870",
				"Milos Uzan",
				"BOS",
				null,
				"G",
				"6-3",
				175
			],
			[
				"1629011",
				"Mitchell Robinson",
				"BOS",
				"4",
				"C-F",
				"7-0",
				240
			],
			[
				"1628964",
				"Mo Bamba",
				"UTA",
				"11",
				"C",
				"7-0",
				231
			],
			[
				"1642885",
				"Mohamed Diawara",
				"NYK",
				"51",
				"F",
				"6-9",
				225
			],
			[
				"1643516",
				"Morez Johnson Jr.",
				"DAL",
				"14",
				"F",
				"6-9",
				250
			],
			[
				"1629021",
				"Moritz Wagner",
				"BKN",
				"21",
				"F-C",
				"6-11",
				245
			],
			[
				"1630541",
				"Moses Moody",
				"GSW",
				"4",
				"G",
				"6-5",
				211
			],
			[
				"1631243",
				"Mouhamed Gueye",
				"ATL",
				"18",
				"F",
				"6-11",
				210
			],
			[
				"1630619",
				"Moussa Cisse",
				"DAL",
				"30",
				"C",
				"6-11",
				220
			],
			[
				"1631217",
				"Moussa Diabaté",
				"CHA",
				"14",
				"F",
				"6-10",
				210
			],
			[
				"1626167",
				"Myles Turner",
				"MIL",
				"3",
				"C-F",
				"6-11",
				250
			],
			[
				"1642066",
				"Myron Gardner",
				"MIA",
				"15",
				"F",
				"6-5",
				220
			],
			[
				"1641772",
				"Nae'Qwan Tomlin",
				"CLE",
				"35",
				"F",
				"6-8",
				210
			],
			[
				"1630230",
				"Naji Marshall",
				"DAL",
				"3",
				"F",
				"6-6",
				220
			],
			[
				"1643417",
				"Nate Ament",
				"MIL",
				null,
				"F",
				"6-10",
				207
			],
			[
				"1642927",
				"Nate Bittle",
				"TOR",
				null,
				"C",
				"7-0",
				215
			],
			[
				"1629675",
				"Naz Reid",
				"CHA",
				"11",
				"C-F",
				"6-9",
				264
			],
			[
				"1629674",
				"Neemias Queta",
				"BOS",
				"88",
				"C",
				"7-0",
				248
			],
			[
				"1629651",
				"Nic Claxton",
				"CHI",
				"9",
				"C",
				"6-11",
				215
			],
			[
				"1643592",
				"Nick Boyd",
				"GSW",
				null,
				"G",
				"6-3",
				177
			],
			[
				"1643568",
				"Nick Martinelli",
				"LAC",
				null,
				"F",
				"6-7",
				220
			],
			[
				"1643761",
				"Nick Pringle",
				"BKN",
				null,
				"F",
				"6-10",
				228
			],
			[
				"1630208",
				"Nick Richards",
				"MIA",
				"8",
				"C",
				"6-11",
				245
			],
			[
				"1629638",
				"Nickeil Alexander-Walker",
				"ATL",
				"7",
				"G",
				"6-5",
				205
			],
			[
				"203999",
				"Nikola Jokić",
				"DEN",
				"15",
				"C",
				"6-11",
				284
			],
			[
				"1631107",
				"Nikola Jović",
				"MIA",
				"5",
				"F",
				"6-10",
				205
			],
			[
				"1642260",
				"Nikola Topić",
				"OKC",
				"44",
				"G",
				"6-6",
				200
			],
			[
				"202696",
				"Nikola Vučević",
				"ORL",
				"9",
				"C",
				"6-9",
				265
			],
			[
				"1642363",
				"Nique Clifford",
				"SAC",
				"10",
				"G",
				"6-5",
				175
			],
			[
				"1642855",
				"Noa Essengue",
				"CHI",
				"24",
				"F",
				"6-8",
				194
			],
			[
				"1641730",
				"Noah Clowney",
				"BKN",
				"21",
				"F-C",
				"6-10",
				210
			],
			[
				"1642869",
				"Noah Penda",
				"ORL",
				"93",
				"G-F",
				"6-7",
				215
			],
			[
				"1642849",
				"Nolan Traore",
				"BKN",
				"13",
				"G",
				"6-3",
				185
			],
			[
				"1626181",
				"Norman Powell",
				"CHI",
				"24",
				"G",
				"6-3",
				215
			],
			[
				"1630167",
				"Obi Toppin",
				"IND",
				"1",
				"F",
				"6-9",
				220
			],
			[
				"1630534",
				"Ochai Agbaji",
				"NYK",
				"30",
				"G",
				"6-5",
				215
			],
			[
				"1628384",
				"OG Anunoby",
				"NYK",
				"8",
				"F-G",
				"6-7",
				240
			],
			[
				"1641765",
				"Olivier-Maxence Prosper",
				"MEM",
				"18",
				"F",
				"6-7",
				230
			],
			[
				"1630168",
				"Onyeka Okongwu",
				"ATL",
				"17",
				"F-C",
				"6-10",
				240
			],
			[
				"1631131",
				"Oscar Tshiebwe",
				"HOU",
				"34",
				"F-C",
				"6-8",
				255
			],
			[
				"1642345",
				"Oso Ighodaro",
				"PHX",
				"11",
				"F",
				"6-11",
				235
			],
			[
				"1642923",
				"Otega Oweh",
				"OKC",
				"13",
				"G",
				"6-4",
				215
			],
			[
				"1631172",
				"Ousmane Dieng",
				"MIL",
				"21",
				"F",
				"6-9",
				185
			],
			[
				"1629023",
				"P.J. Washington",
				"DAL",
				"25",
				"F",
				"6-7",
				230
			],
			[
				"1642359",
				"Pacôme Dadiet",
				"NYK",
				"4",
				"F",
				"6-9",
				210
			],
			[
				"1631094",
				"Paolo Banchero",
				"ORL",
				"5",
				"F",
				"6-10",
				250
			],
			[
				"1627783",
				"Pascal Siakam",
				"IND",
				"43",
				"F",
				"6-8",
				245
			],
			[
				"1626192",
				"Pat Connaughton",
				"CHA",
				"21",
				"G",
				"6-5",
				209
			],
			[
				"1630311",
				"Pat Spencer",
				"PHX",
				"61",
				"G",
				"6-2",
				205
			],
			[
				"1630172",
				"Patrick Williams",
				"CHI",
				"44",
				"F",
				"6-6",
				235
			],
			[
				"202331",
				"Paul George",
				"BOS",
				"8",
				"F",
				"6-8",
				230
			],
			[
				"1630194",
				"Paul Reed",
				"DET",
				"7",
				"F",
				"6-9",
				210
			],
			[
				"1630202",
				"Payton Pritchard",
				"BOS",
				"11",
				"G",
				"6-1",
				195
			],
			[
				"1641796",
				"Pelle Larsson",
				"MIA",
				"9",
				"G",
				"6-5",
				215
			],
			[
				"1631250",
				"Pete Nance",
				"MIL",
				"35",
				"F",
				"6-9",
				225
			],
			[
				"1643614",
				"Peter Suder",
				"CHI",
				"35",
				"G",
				"6-5",
				215
			],
			[
				"1631212",
				"Peyton Watson",
				"CLE",
				"8",
				"G",
				"6-8",
				200
			],
			[
				"1641790",
				"PJ Hall",
				"CHA",
				"16",
				"C",
				"6-8",
				245
			],
			[
				"1630173",
				"Precious Achiuwa",
				"SAC",
				"9",
				"F",
				"6-8",
				243
			],
			[
				"1643595",
				"Quadir Copeland",
				"HOU",
				null,
				"G",
				"6-6",
				203
			],
			[
				"1629656",
				"Quentin Grimes",
				"LAL",
				"5",
				"G",
				"6-5",
				207
			],
			[
				"1631245",
				"Quenton Jackson",
				"IND",
				"29",
				"G",
				"6-4",
				173
			],
			[
				"1642366",
				"Quinten Post",
				"MEM",
				"21",
				"C",
				"7-0",
				238
			],
			[
				"1643572",
				"Rafael Castro",
				"HOU",
				null,
				"C",
				"6-11",
				220
			],
			[
				"1642853",
				"Rasheer Fleming",
				"PHX",
				"20",
				"F",
				"6-9",
				240
			],
			[
				"1641712",
				"Rayan Rupert",
				"PHI",
				"21",
				"G-F",
				"6-7",
				205
			],
			[
				"1642484",
				"RayJ Dennis",
				"ATL",
				"00",
				"G",
				"6-1",
				180
			],
			[
				"1642263",
				"Reed Sheppard",
				"HOU",
				"15",
				"G",
				"6-2",
				185
			],
			[
				"1643792",
				"Rienk Mast",
				"IND",
				null,
				"C",
				"6-10",
				248
			],
			[
				"1642434",
				"Riley Minix",
				"CLE",
				"12",
				"F",
				"6-7",
				230
			],
			[
				"1629628",
				"RJ Barrett",
				"TOR",
				"9",
				"F-G",
				"6-6",
				214
			],
			[
				"1642265",
				"Rob Dillingham",
				"CHI",
				"7",
				"G",
				"6-2",
				175
			],
			[
				"1629057",
				"Robert Williams III",
				"POR",
				"35",
				"C-F",
				"6-9",
				249
			],
			[
				"1642911",
				"Rocco Zikarsky",
				"MIN",
				"44",
				"C",
				"7-3",
				227
			],
			[
				"1631199",
				"Ron Harper Jr.",
				"BOS",
				"13",
				"G-F",
				"6-5",
				233
			],
			[
				"1641842",
				"Ronald Holland II",
				"DET",
				"5",
				"F",
				"6-8",
				206
			],
			[
				"1626220",
				"Royce O'Neale",
				"CHA",
				"00",
				"F",
				"6-6",
				226
			],
			[
				"203497",
				"Rudy Gobert",
				"MIN",
				"27",
				"C",
				"7-1",
				258
			],
			[
				"1629060",
				"Rui Hachimura",
				"LAC",
				"28",
				"F",
				"6-8",
				230
			],
			[
				"1643553",
				"Ryan Conwell",
				"MIA",
				"4",
				"G",
				"6-4",
				215
			],
			[
				"1642346",
				"Ryan Dunn",
				"PHX",
				"0",
				"F",
				"6-7",
				216
			],
			[
				"1641750",
				"Ryan Kalkbrenner",
				"CHA",
				"11",
				"C",
				"7-1",
				256
			],
			[
				"1642948",
				"Ryan Nembhard",
				"CHA",
				"9",
				"G",
				"5-11",
				180
			],
			[
				"1631157",
				"Ryan Rollins",
				"MIL",
				"13",
				"G",
				"6-3",
				180
			],
			[
				"1630180",
				"Saddiq Bey",
				"NOP",
				"41",
				"G-F",
				"6-8",
				215
			],
			[
				"1643148",
				"Saint Thomas",
				"PHI",
				null,
				"F",
				"6-7",
				235
			],
			[
				"1630573",
				"Sam Hauser",
				"BOS",
				"30",
				"F",
				"6-7",
				217
			],
			[
				"1630241",
				"Sam Merrill",
				"CLE",
				"5",
				"G",
				"6-4",
				205
			],
			[
				"1643093",
				"Samson Johnson",
				"POR",
				null,
				"C",
				"6-10",
				224
			],
			[
				"1643778",
				"Samuel Hoiberg",
				"PHX",
				null,
				null,
				null,
				null
			],
			[
				"1630572",
				"Sandro Mamukelashvili",
				"LAL",
				"54",
				"F-C",
				"6-9",
				240
			],
			[
				"1630583",
				"Santi Aldama",
				"DAL",
				"34",
				"F-C",
				"7-0",
				215
			],
			[
				"1630703",
				"Scoot Henderson",
				"POR",
				"00",
				"G",
				"6-3",
				207
			],
			[
				"1630567",
				"Scottie Barnes",
				"TOR",
				"4",
				"F-G",
				"6-8",
				237
			],
			[
				"1630590",
				"Scotty Pippen Jr.",
				"MEM",
				"1",
				"G",
				"6-2",
				170
			],
			[
				"1642951",
				"Sean Pedulla",
				"HOU",
				null,
				"G",
				"6-1",
				195
			],
			[
				"1643547",
				"Sergio de Larrea",
				"DAL",
				"55",
				"G",
				"6-5",
				175
			],
			[
				"1631101",
				"Shaedon Sharpe",
				"POR",
				"17",
				"G",
				"6-5",
				210
			],
			[
				"1628983",
				"Shai Gilgeous-Alexander",
				"OKC",
				"2",
				"G",
				"6-6",
				195
			],
			[
				"1631321",
				"Sidy Cissoko",
				"POR",
				"91",
				"G",
				"6-6",
				220
			],
			[
				"1631323",
				"Simone Fontecchio",
				"MIA",
				"0",
				"F",
				"6-7",
				209
			],
			[
				"1642883",
				"Sion James",
				"CHA",
				"4",
				"G",
				"6-5",
				220
			],
			[
				"1642461",
				"Spencer Jones",
				"DEN",
				"21",
				"F",
				"6-7",
				225
			],
			[
				"201939",
				"Stephen Curry",
				"GSW",
				"30",
				"G",
				"6-2",
				185
			],
			[
				"1642264",
				"Stephon Castle",
				"SAS",
				"5",
				"G",
				"6-6",
				215
			],
			[
				"203500",
				"Steven Adams",
				"HOU",
				"12",
				"C",
				"6-11",
				265
			],
			[
				"1629004",
				"Svi Mykhailiuk",
				"UTA",
				"10",
				"G-F",
				"6-7",
				205
			],
			[
				"204456",
				"T.J. McConnell",
				"IND",
				"9",
				"G",
				"6-1",
				190
			],
			[
				"1629605",
				"Tacko Fall",
				"PHI",
				"99",
				"C",
				"7-6",
				311
			],
			[
				"1643007",
				"Taelon Peter",
				"SAS",
				"4",
				"G",
				"6-3",
				185
			],
			[
				"1642926",
				"Tamar Bates",
				"UTA",
				"7",
				"G",
				"6-4",
				195
			],
			[
				"1631106",
				"Tari Eason",
				"HOU",
				"17",
				"F",
				"6-8",
				215
			],
			[
				"1641844",
				"Tarik Biberovic",
				"DAL",
				null,
				"F",
				"6-7",
				218
			],
			[
				"1643542",
				"Tarris Reed Jr.",
				"SAS",
				"10",
				"C",
				"6-11",
				265
			],
			[
				"1627752",
				"Taurean Prince",
				"DET",
				"12",
				"F",
				"6-6",
				218
			],
			[
				"1641707",
				"Taylor Hendricks",
				"MEM",
				"22",
				"F",
				"6-9",
				215
			],
			[
				"1629611",
				"Terance Mann",
				"BKN",
				"14",
				"G-F",
				"6-6",
				215
			],
			[
				"1630545",
				"Terrence Shannon Jr",
				"MIN",
				"4",
				"G-F",
				"6-6",
				215
			],
			[
				"1628418",
				"Thomas Bryant",
				"CLE",
				"3",
				"C-F",
				"6-9",
				248
			],
			[
				"1642850",
				"Thomas Sorber",
				"OKC",
				"12",
				"C",
				"6-9",
				250
			],
			[
				"1642275",
				"Tidjane Salaün",
				"CHA",
				"31",
				"F",
				"6-10",
				207
			],
			[
				"203501",
				"Tim Hardaway Jr.",
				"MIA",
				"10",
				"G-F",
				"6-5",
				205
			],
			[
				"1643591",
				"Tobe Awaka",
				"CHI",
				null,
				"F",
				"6-8",
				250
			],
			[
				"1643588",
				"Tobi Lawal",
				"DAL",
				"33",
				"F",
				"6-8",
				215
			],
			[
				"202699",
				"Tobias Harris",
				"SAS",
				"23",
				"F",
				"6-8",
				226
			],
			[
				"1642449",
				"Tolu Smith",
				"DET",
				"35",
				"F",
				"6-11",
				null
			],
			[
				"1641739",
				"Toumani Camara",
				"POR",
				"33",
				"F",
				"6-7",
				230
			],
			[
				"1629027",
				"Trae Young",
				"WAS",
				"3",
				"G",
				"6-2",
				164
			],
			[
				"1631218",
				"Trayce Jackson-Davis",
				"TOR",
				"32",
				"F",
				"6-9",
				245
			],
			[
				"1643621",
				"Tre Donaldson",
				"MIA",
				"24",
				"G",
				"6-3",
				195
			],
			[
				"1642848",
				"Tre Johnson",
				"WAS",
				"12",
				"G",
				"6-5",
				190
			],
			[
				"1630200",
				"Tre Jones",
				"CHI",
				"30",
				"G",
				"6-1",
				190
			],
			[
				"1630544",
				"Tre Mann",
				"WAS",
				"23",
				"G",
				"6-4",
				178
			],
			[
				"1630570",
				"Trendon Watford",
				"NOP",
				"9",
				"G-F",
				"6-8",
				245
			],
			[
				"1642350",
				"Trevon Brazile",
				"DEN",
				null,
				"F",
				"6-10",
				220
			],
			[
				"1641725",
				"Trey Alexander",
				"UTA",
				"23",
				"G",
				"6-5",
				185
			],
			[
				"1641998",
				"Trey Jemison III",
				"TOR",
				"50",
				"C",
				"6-10",
				270
			],
			[
				"1626168",
				"Trey Lyles",
				"MIN",
				"41",
				"F",
				"6-9",
				234
			],
			[
				"1630530",
				"Trey Murphy III",
				"NOP",
				"25",
				"F",
				"6-8",
				206
			],
			[
				"1641783",
				"Tristan da Silva",
				"ORL",
				"23",
				"F",
				"6-8",
				217
			],
			[
				"1642400",
				"Tristan Enaruna",
				"CLE",
				"21",
				"F",
				"6-7",
				220
			],
			[
				"1641774",
				"Tristan Vukcevic",
				"WAS",
				"00",
				"F",
				"7-0",
				220
			],
			[
				"1643620",
				"Tucker DeVries",
				"BOS",
				null,
				null,
				null,
				null
			],
			[
				"1629660",
				"Ty Jerome",
				"MEM",
				"2",
				"G-F",
				"6-5",
				195
			],
			[
				"1643548",
				"Tyler Bilodeau",
				"BKN",
				"34",
				"F",
				"6-9",
				230
			],
			[
				"1629639",
				"Tyler Herro",
				"MIL",
				"11",
				"G",
				"6-5",
				195
			],
			[
				"1642278",
				"Tyler Kolek",
				"NYK",
				"13",
				"G",
				"6-2",
				195
			],
			[
				"1630169",
				"Tyrese Haliburton",
				"IND",
				"0",
				"G",
				"6-5",
				185
			],
			[
				"1630178",
				"Tyrese Maxey",
				"PHI",
				"0",
				"G",
				"6-2",
				200
			],
			[
				"1642878",
				"Tyrese Proctor",
				"CLE",
				"24",
				"G",
				"6-4",
				185
			],
			[
				"1626145",
				"Tyus Jones",
				"DEN",
				"5",
				"G",
				"6-0",
				196
			],
			[
				"1642391",
				"Ugonna Onyenso",
				"DET",
				null,
				"C",
				"6-11",
				225
			],
			[
				"1641705",
				"Victor Wembanyama",
				"SAS",
				"1",
				"F-C",
				"7-4",
				235
			],
			[
				"1630249",
				"Vít Krejčí",
				"POR",
				"27",
				"G",
				"6-8",
				195
			],
			[
				"1642845",
				"VJ Edgecombe",
				"PHI",
				"77",
				"G",
				"6-4",
				190
			],
			[
				"1642884",
				"Vladislav Goldin",
				"MIA",
				"50",
				"C",
				"7-0",
				250
			],
			[
				"1631117",
				"Walker Kessler",
				"LAL",
				"14",
				"C",
				"7-2",
				245
			],
			[
				"1642383",
				"Walter Clayton Jr.",
				"MEM",
				"4",
				"G",
				"6-4",
				195
			],
			[
				"1628976",
				"Wendell Carter Jr.",
				"ORL",
				"34",
				"C-F",
				"6-10",
				270
			],
			[
				"1642954",
				"Will Richard",
				"GSW",
				"3",
				"G",
				"6-3",
				206
			],
			[
				"1642860",
				"Will Riley",
				"WAS",
				"27",
				"F",
				"6-9",
				180
			],
			[
				"1642905",
				"Yang Hansen",
				"POR",
				"16",
				"C",
				"7-1",
				270
			],
			[
				"1642949",
				"Yanic Konan Niederhäuser",
				"LAC",
				"14",
				"C",
				"6-11",
				242
			],
			[
				"1642865",
				"Yaxel Lendeborg",
				"GSW",
				"1",
				"F",
				"6-9",
				250
			],
			[
				"1642530",
				"Yuki Kawamura",
				"LAC",
				"8",
				"G",
				"5-7",
				159
			],
			[
				"1642274",
				"Yves Missi",
				"NOP",
				"21",
				"C",
				"6-11",
				235
			],
			[
				"1642258",
				"Zaccharie Risacher",
				"DAL",
				"10",
				"F",
				"6-8",
				200
			],
			[
				"1628380",
				"Zach Collins",
				"CHI",
				"12",
				"F-C",
				"6-9",
				240
			],
			[
				"1641744",
				"Zach Edey",
				"MEM",
				"14",
				"C",
				"7-3",
				305
			],
			[
				"203897",
				"Zach LaVine",
				"SAC",
				"8",
				"G",
				"6-5",
				200
			],
			[
				"1630192",
				"Zeke Nnaji",
				"DEN",
				"22",
				"F-C",
				"6-10",
				240
			],
			[
				"1630533",
				"Ziaire Williams",
				"LAL",
				"11",
				"F",
				"6-9",
				185
			],
			[
				"1629627",
				"Zion Williamson",
				"NOP",
				"1",
				"F",
				"6-6",
				284
			],
			[
				"1643544",
				"Zuby Ejiofor",
				"ATL",
				"20",
				"F",
				"6-9",
				240
			],
			[
				"1642389",
				"Zyon Pullin",
				"MIN",
				"15",
				"G",
				"6-4",
				206
			]
		];
		return {
			...{
				"schemaVersion": 1,
				"rosterVersion": "nba-official-2026-27-2026-09-23",
				"retrievedAt": "2026-09-23T08:20:24.836Z",
				"sourceId": "nba.com-official-players-directory"
			},
			players: rows.map((row) => Object.fromEntries(keys.map((key, i) => [key, row[i]])))
		};
	})();
	d["expandedHistoricalPlayerNamesZh"] = (function() {
		return {
			schemaVersion: 1,
			names: "David Thompson	大卫·汤普森\nChris Mullin	克里斯·穆林\nDennis Johnson	丹尼斯·约翰逊\nJojo White	乔乔·怀特\nMitch Richmond	米奇·里奇蒙德\nSidney Moncrief	西德尼·蒙克利夫\nAlex English	亚历克斯·英格利什\nArtis Gilmore	阿蒂斯·吉尔莫尔\nBob Lanier	鲍伯·兰尼尔\nDwight Howard	德怀特·霍华德\nJoe Dumars	乔·杜马斯\nMark Price	马克·普莱斯\nDan Issel	丹·伊塞尔\nLafayette Lever	拉法耶特·莱沃\nMarques Johnson	马奎斯·约翰逊\nMel Daniels	迈尔·丹尼尔斯\nRichie Guerin	里切尔·盖兰\nAdrian Dantley	阿德里安·丹特利\nBrandon Roy	布兰登·罗伊\nCalvin Murphy	凯尔文·墨菲\nCliff Hagan	克里夫·哈根\nJermaine O'Neal	杰梅因·奥尼尔\nLou Hudson	路·哈德森\nBobby Jones	鲍比·琼斯\nBrad Daugherty	布拉德·多赫迪\nDeMarcus Cousins	德马库斯·考辛斯\nDrazen Petrovic	德拉岑·彼德罗维奇\nElton Brand	艾尔顿·布兰德\nGlen Rice	格伦·莱斯\nMaurice Lucas	莫里斯·卢卡斯\nWalter Davis	沃尔特·戴维斯\nWayne Embry	韦恩·埃布里\nAndrei Kirilenko	安德烈·基里连科\nBernard King	伯纳德·金\nBob Love	鲍伯·乐福\nByron Beck	拜伦·贝克\nCharlie Scott	查理·斯科特\nDerek Harper	德里克·哈珀\nEddie Jones	埃迪·琼斯\nFreddie Lewis	弗雷迪·刘易斯\nGail Goodrich	盖尔·古德里奇\nGeorge McGinnis	乔治·麦克吉尼斯\nGus Williams	盖斯·威廉姆斯\nJack Sikma	杰克·希科马\nJamal Mashburn	贾马尔·马什本\nJerry Sloan	杰里·斯隆\nJerry Stackhouse	杰里·斯塔克豪斯\nKevin Johnson	凯文·约翰逊\nKiki Vandeweghe	奇奇·范德维奇\nKyle Lowry	凯尔·洛瑞\nLou Dampier	路·丹皮尔\nMahmoud Abdul-Rauf	马翰默德·阿卜杜勒·劳夫\nMark Eaton	马克·伊顿\nRalph Sampson	拉尔斐·桑普森\nRalph Simpson	拉尔斐·辛普森\nRon Harper	罗恩·哈珀\nSpencer Haywood	斯宾塞·海伍德\nTom Chambers	汤姆·钱伯斯\nTom Heinsohn	汤姆·海恩索恩\nWorld Free	沃尔德·弗瑞\nAntonio McDyess	安东尼奥·迈克戴斯\nArvydas Sabonis	阿维达斯·萨博尼斯\nBailey Howell	拜利·霍维尔\nBob Dandridge	鲍伯·丹德里奇\nBob Netolicky	鲍勃·内特里奇\nBuck Williams	布克·威廉姆斯\nCarlos Boozer	卡洛斯·布泽尔\nCaron Butler	卡隆·巴特勒\nDan Majerle	丹·马尔利\nDerrick Coleman	德里克·科尔曼\nDick Van Arsdale	迪克·范阿斯戴尔\nFred Brown	弗雷德·布朗\nJim Jackson	吉姆·杰克逊\nJoe Caldwell	乔·考德威尔\nJohn Starks	约翰·斯塔克斯\nKenny Anderson	桑蒂埃塔·安德森\nLarry Johnson	拉里·约翰逊\nLarry Kenon	拉里·凯侬\nLarry Nance	拉里·南斯\nMark Aguirre	马克·阿吉雷\nMetta World Peace	慈·沃尔德·皮斯\nMichael Finley	迈克尔·芬利\nMichael Redd	迈克尔·里德\nPaul Westphal	保罗·韦斯特法尔\nPhil Chenier	菲尔·切尼尔\nRandy Smith	兰迪·史密斯\nRolando Blackman	罗兰多·布莱克曼\nRudy Tomjanovich	鲁迪·汤姆贾诺维奇\nSam Cassell	萨姆·卡塞尔\nSleepy Floyd	斯里谱·弗洛伊德\nTerry Cummings	特里·卡明斯\nTom Gugliotta	汤姆·古格利奥塔\nVlade Divac	瓦拉德·迪瓦茨\nWalt Bellamy	沃尔特·贝拉米\nZydrunas Ilgauskas	扎诸纳斯·伊尔戈斯卡斯\nAntawn Jamison	安托万·贾米森\nB.J. Armstrong	B.J.·阿姆斯特朗\nBill Laimbeer	比尔·兰比尔\nChet Walker	切特·沃克\nChris Kaman	克里斯·卡曼\nChuck Person	查克·佩森\nDanny Manning	丹尼·曼宁\nDarrell Griffith	达雷尔·格里菲斯\nDetlef Schrempf	戴特勒福·施拉姆夫\nDon Buse	唐·布斯\nDon Ohl	唐·奥尔\nDoug Collins	道格·科林斯\nGeoff Petrie	杰夫·佩特里\nGlenn Robinson	格伦·罗宾逊\nHersey Hawkins	何塞·霍金斯\nJamaal Wilkes	贾马尔·威尔克斯\nJeff Ruland	杰夫·卢兰德\nJerome Kersey	杰罗姆·科尔西\nKenny Smith	桑蒂埃塔·史密斯\nKenyon Martin	肯扬·马丁\nKevin Willis	凯文·威利斯\nMarcus Camby	马库斯·坎比\nOtis Birdsong	奥蒂斯·比尔德松\nRik Smits	里克·斯米特斯\nSean Elliott	肖恩·埃利奥特\nSerge Ibaka	塞尔吉·伊巴卡\nSidney Wicks	西德尼·威克斯\nTerrell Brandon	特里尔·布兰登\nTerry Porter	特里·波特\nVin Baker	维恩·贝克\nAnthony Mason	安东尼·梅森\nAustin Carr	奥斯汀·凯尔\nBrian Winters	布里安·温特斯\nBruce Bowen	布鲁斯·鲍文\nCampy Russell	坎比·拉塞尔\nCharles Oakley	查尔斯·奥克利\nConnie Hawkins	康尼尔·霍金斯\nCorey Maggette	科里·马盖蒂\nDamon Stoudamire	达蒙·斯塔德迈尔\nDan Roundfield	丹·劳恩德菲尔德\nEddie Johnson	埃迪·约翰逊\nJack Marin	杰克·马琳\nJames Silas	詹姆斯·塞拉斯\nJeff Malone	杰夫·马龙\nJosh Smith	约什·史密斯\nKeith Van Horn	基斯·范·霍恩\nKelly Tripucka	凯利·特里普卡\nLarry Costello	拉里·科斯特洛\nMaurice Cheeks	莫里斯·奇克斯\nMichael Cooper	迈克尔·库珀\nMike Mitchell	迈克·米切尔\nMookie Blaylock	穆奇·布雷洛克\nNorm Nixon	诺姆·尼克森\nNorm Van Lier	诺姆·范里尔\nOtis Thorpe	奥蒂斯·索普\nPurvis Short	普维斯·绍特\nReggie Theus	雷吉·瑟乌斯\nRony Seikaly	罗尼·塞卡利\nSam Lacey	萨姆·拉西\nShareef Abdur-Rahim	沙里夫·阿布杜·拉希姆\nThurl Bailey	瑟尔·贝利\nTruck Robinson	特鲁克·罗宾逊\nAlvan Adams	阿尔万·亚当斯\nAntonio Davis	安东尼奥·戴维斯\nChristian Laettner	克里斯蒂安·莱特纳\nDell Curry	戴尔·库里\nDoug West	道格·韦斯特\nHorace Grant	霍兰斯·格兰特\nJames Donaldson	詹姆斯·唐纳森\nJim Paxson	吉姆·帕克森\nKendall Gill	肯道尔·吉尔\nKevin Duckworth	凯文·达克沃斯\nMorris Peterson	莫里斯·彼得森\nMuggsy Bogues	马格西·博格斯\nNick Anderson	尼克·安德森\nPaul Pressey	保罗·普莱西\nSteven Smith	斯蒂文·史密斯\nToni Kukoc	托尼·库科奇\nWally Szczerbiak	沃利·斯泽比亚克\nAndrea Bargnani	安德里亚·巴格纳尼\nBingo Smith	宾高·史密斯\nBrad Davis	布拉德·戴维斯\nBryant Reeves	布莱恩特·里夫斯\nDavid Wesley	大卫·韦斯利\nDennis Scott	丹尼斯·斯科特\nDoc Rivers	道格·里弗斯\nDoug Christie	道格·克里斯蒂\nGerald Wallace	杰拉德·华莱士\nHassan Whiteside	哈桑·怀特塞德\nJason Williams	杰森·威廉姆斯\nJeremy Lin	杰里米·林\nJim Chones	吉姆·琼恩斯\nJohnny Moore	约翰尼·摩尔\nJosh Howard	约什·霍华德\nLatrell Sprewell	拉特雷尔·斯普雷维尔\nP.J. Brown	PJ·布朗\nRyan Anderson	莱恩·安德森\nScott Skiles	斯科特·斯凯尔斯\nSwen Nater	斯温·纳特\nTyson Chandler	泰森·钱德勒\nAl Harrington	艾尔·哈灵顿\nDarrell Armstrong	达雷尔·阿姆斯特朗\nGreg Oden	格雷格·奥登\nNicolas Batum	尼古拉斯·巴图姆\nRudy Gay	鲁迪·盖伊\nStephen Jackson	斯蒂芬·杰克逊\nVernon Maxwell	弗农·麦克斯维尔\nA.C. Green	A.C.·格林\nByron Scott	拜伦·斯科特\nHot Rod Williams	霍特·罗德·威廉姆斯\nJeff Hornacek	杰夫·霍纳塞克\nLonzo Ball	朗佐·鲍尔\nNick Van Exel	尼克·范埃克塞尔\nRudy LaRusso	鲁迪·拉鲁索\nDanny Green	丹尼·格林\nKerry Kittles	科里·基特尔斯\nRick Fox	里克·福克斯\nVinnie Johnson	维尼尔·约翰逊\nAntoine Walker	安托万·沃克\nBill Bradley	比尔·布拉德利\nDick Barnett	迪克·巴奈特\nEric Snow	埃里克·斯诺\nHenry Bibby	亨利·毕比\nJR Smith	JR·史密斯\nLaPhonso Ellis	拉方索·埃利斯\nLarry Hughes	拉里·休斯\nAaron McKie	阿隆·麦基\nAlton Lister	阿尔顿·李斯特\nAlvin Robertson	阿尔文·罗伯特森\nAvery Johnson	埃弗里·约翰逊\nCharles Smith	查尔斯·史密斯\nChris Andersen	克里斯·安德森\nClifford Robinson	克利福德·罗宾逊\nCraig Ehlo	克雷格·埃卢\nDanny Ainge	丹尼·安吉\nDarrall Imhoff	达雷尔·伊姆霍夫\nGeorge Hill	乔治·希尔\nJohn Paxson	约翰·帕克森\nJohnny Newman	约翰尼·纽曼\nMychal Thompson	迈克尔·汤普森\nRaef LaFrentz	里夫·拉夫伦茨\nRafer Alston	拉夫·阿尔斯通\nSarunas Marciulionis	萨鲁纳斯·马修利奥尼斯\nSidney Green	西德尼·格林\nTroy Hudson	特洛伊·哈德森\nAntonio Daniels	安东尼奥·丹尼尔斯\nBrendan Haywood	布兰登·海伍德\nDarren Collison	达伦·科里森\nDeShawn Stevenson	德肖恩·史蒂文森\nIke Austin	埃克·奥斯汀\nLuc Longley	卢克·朗利\nNate McMillan	内特·麦克米兰\nQuintin Dailey	奎因汀·戴利\nReggie Williams	雷吉·威廉姆斯\nSam Perkins	萨姆·帕金斯\nSteve Kerr	史蒂夫·科尔\nSteve Mix	史蒂夫·米克斯\nTaj Gibson	泰·吉布森\nTiago Splitter	提亚哥·斯普里特\nTristan Thompson	特里斯坦·汤普森\nAdonal Foyle	阿多纳尔·福耶尔\nBobby Jackson	鲍比·杰克逊\nBrent Barry	布伦特·巴里\nBryant Stith	布莱恩特·斯蒂奇\nCaldwell Jones	卡尔迪维尔·琼斯\nCarl Landry	卡尔·兰德里\nDerek Fisher	德里克·费舍尔\nDonyell Marshall	唐耶尔·马绍尔\nEd Davis	埃德·戴维斯\nEtan Thomas	伊坦·托马斯\nHubert Davis	休伯特·戴维斯\nJ.J. Barea	J.J.·巴里亚\nJaVale McGee	贾维尔·麦基\nKendrick Perkins	肯德里克·帕金斯\nKenny Gattison	桑蒂埃塔·加蒂松\nLucius Allen	鲁西斯·阿伦\nMarreese Speights	马利斯·斯贝茨\nMickael Pietrus	迈克尔·皮特鲁斯\nNazr Mohammed	纳兹尔·莫罕默德\nNene	内内·希拉里奥\nPatty Mills	帕蒂·米尔斯\nQuentin Richardson	昆廷·理查德森\nRandy Wittman	兰迪·维特曼\nRobert Horry	罗伯特·霍里\nRonnie Brewer	罗尼·布鲁尔\nScot Pollard	斯科特·波拉德\nSpud Webb	斯普德·韦伯\nTree Rollins	特里·罗林斯\nZaza Pachulia	扎扎·帕楚里亚\nAdam Keefe	亚当·基费\nAlvin Williams	阿尔文·威廉姆斯\nAnderson Varejao	安德森·瓦莱乔\nBonzi Wells	邦奇·威尔斯\nBrian Grant	布里安·格兰特\nBryon Russell	拜伦·拉塞尔\nCharlie Ward	查理·沃德\nCliff Levingston	克里夫·莱温斯顿\nCorey Brewer	科里·布鲁尔\nCorliss Williamson	考里斯·威廉姆森\nCory Joseph	科里·约瑟夫\nDarius Songaila	达柳斯·桑盖拉\nDrew Gooden	德鲁·古登\nElden Campbell	埃尔登·坎贝尔\nFestus Ezeli	费斯图斯·艾泽里\nIman Shumpert	伊曼·香珀特\nJames Edwards	詹姆斯·爱德华兹\nJames Posey	詹姆斯·波西\nJared Dudley	贾里德·杜德利\nJim McMillian	吉姆·麦克米利安\nJon Koncak	乔恩·考恩凯克\nMalik Rose	马利克·罗斯\nMatt Barnes	马特·巴恩斯\nMehmet Okur	梅米特·奥库\nRick Mahorn	里克·马洪\nRicky Pierce	里基·皮尔斯\nScott Wedman	斯科特·威德曼\nStacey Augmon	斯塔塞·奥格蒙\nThabo Sefolosha	萨波·塞弗罗萨\nTyrone Hill	泰隆·希尔\nAaron Brooks	阿隆·布鲁克斯\nAndray Blatche	安德雷·布拉切\nAnthony Carter	安东尼·卡特\nBill Cartwright	比尔·卡特赖特\nBo Outlaw	伯·奥特洛\nBrian Shaw	布里安·肖\nC.J. Watson	C.J.·沃特森\nChucky Atkins	查基·阿特金斯\nCraig Hodges	克雷格·霍奇斯\nDarrell Arthur	达雷尔·亚瑟\nDevean George	德文·乔治\nEduardo Najera	埃东多·纳胡拉\nErvin Johnson	埃尔文·约翰逊\nEvan Turner	埃文·特纳\nFred Hetzel	弗雷德·黑特泽尔\nGene Banks	杰纳·班克斯\nGeorge Lynch	乔治·林奇\nGlen Davis	格伦·戴维斯\nGreg Anthony	格雷格·安东尼\nGuerschon Yabusele	盖尔雄·亚布塞莱\nHoward Eisley	霍华德·艾斯利\nIsaiah Rider	以赛亚·莱德\nJaden Ivey	杰登·艾维\nJerry Sichting	杰里·希汀\nJuwan Howard	朱万·霍华德\nKeith Erickson	基斯·埃里克森\nKurt Rambis	科特·兰比斯\nKurt Thomas	科特·托马斯\nLandry Fields	兰德里·菲尔兹\nLawrence Funderburke	劳伦斯·范德伯克\nLeon Powe	里昂·鲍威\nLorenzen Wright	洛伦岑·赖特\nMario Chalmers	马里奥·查尔莫斯\nMario Elie	马里奥·埃利\nMatthew Dellavedova	马修·德拉维多瓦\nNick Collison	尼克·科里森\nQuincy Pondexter	昆西·庞德塞特\nRasho Nesterovic	拉苏·内斯特洛维奇\nRick Roberson	里克·罗伯森\nRobert Pack	罗伯特·派克\nRod Higgins	罗德·希金斯\nRodney McCray	罗德尼·麦克雷\nRudy Fernandez	鲁迪·费尔南德斯\nRyan Hollins	莱恩·霍林斯\nShandon Anderson	山顿·安德森\nShawn Bradley	肖恩·布拉德利\nSteve Novak	史蒂夫·诺瓦克\nTerry Teagle	特里·蒂格\nTimofey Mozgov	提莫菲·莫兹戈夫\nVinny Del Negro	文尼·德尔内格罗\nWinston Bennett	温斯顿·本内特\nAlaa Abdelnaby	阿拉拉·阿布德纳比\nAnthony Johnson	安东尼·约翰逊\nBrian Cook	布里安·库克\nBrian Scalabrine	布里安·斯卡拉布赖恩\nCam Thomas	卡姆·托马斯\nCameron Payne	卡梅隆·佩恩\nCole Anthony	科尔·安东尼\nDamon Jones	达蒙·琼斯\nDaniel Gibson	丹尼尔·吉布森\nDarryl Dawkins	达瑞尔·道金斯\nDonald Royal	唐纳德·洛耶尔\nEddie House	埃迪·豪斯\nGreg Smith	格雷格·史密斯\nHakim Warrick	哈基姆·瓦里克\nJames Jones	詹姆斯·琼斯\nJared Jeffries	贾里德·杰弗里斯\nJoel Anthony	乔尔·安东尼\nJohn Long	约翰·朗\nJon McGlocklin	乔恩·麦克格洛克林\nKeith Askins	基斯·阿斯金斯\nLeandro Barbosa	莱昂德罗·巴博萨\nMicheal Williams	米切尔·威廉姆斯\nMike Dunleavy	迈克·邓利维\nMike Gminski	迈克·戈明斯基\nPhil Jackson	菲尔·杰克逊\nRandy Brown	兰迪·布朗\nRodney Rogers	罗德尼·罗杰斯\nSasha Pavlovic	萨沙·帕夫洛维奇\nScott Burrell	斯科特·伯勒尔\nShaun Livingston	肖恩·利文斯顿\nSpeedy Claxton	斯彼迪·克拉克斯顿\nStacey King	斯塔塞·金\nSteven Hunter	斯蒂文·亨特\nWalt Williams	沃尔特·威廉姆斯\nWes Matthews	韦斯·马修斯\nBeno Udrih	本诺·尤德里\nCharlie Davis	查理·戴维斯\nChris Copeland	克里斯·科普兰德\nDaequan Cook	戴奎恩·库克\nDante Cunningham	丹特·坎宁安\nFred Hoiberg	弗雷德·霍伊博格\nJake Tsakalidis	杰克·查卡利迪斯\nJake Voskuhl	杰克·沃斯库尔\nJason Kapono	杰森·卡波诺\nJodie Meeks	朱迪·米克斯\nJoe Kleine	乔·克莱恩\nJohnny Davis	约翰尼·戴维斯\nJulian Reese	朱利安·里斯\nKeith Bogans	基斯·博甘斯\nKelenna Azubuike	凯兰纳·阿祖布伊克\nKevin Grevey	凯文·格里文\nLuther Head	卢瑟·海德\nMark Madsen	马克·马德森\nMatt Bonner	马特·邦纳\nMike James	迈克·詹姆斯\nMike Penberthy	迈克·潘佩西\nOmer Asik	欧米尔·阿西克\nRandy Breuer	兰迪·布鲁尔\nSam Vincent	萨姆·文森特\nScott Williams	斯科特·威廉姆斯\nSean Rooks	肖恩·卢克斯\nSolomon Hill	所罗门·希尔\nTariq Abdul-Wahad	塔里奇·阿卜杜勒·瓦哈德\nTom Hammonds	汤姆·哈蒙德\nTrent Tucker	特伦特·塔克\nVince Williams Jr.	文斯·威廉姆斯\nWill Perdue	威尔·佩尔多\nWillie Anderson	威利·安德森\nWillie Burton	威利·伯顿\nAaron Williams	阿隆·威廉姆斯\nAdrian Griffin	阿德里安·格里芬\nAron Baynes	阿隆·贝恩斯\nAustin Daye	奥斯汀·达耶\nBrandon Armstrong	布兰登·阿姆斯特朗\nCalvin Booth	凯尔文·布斯\nCarl Herrera	卡尔·埃雷拉\nChris Boucher	克里斯·布歇\nChris Morris	克里斯·莫里斯\nChuck Hayes	查克·海斯\nDahntay Jones	邓台·琼斯\nDamian Jones	达米安·琼斯\nDante Exum	丹特·艾克萨姆\nDarvin Ham	达尔文·哈姆\nDave Corzine	戴夫·科尔辛\nDee Brown	迪·布朗\nDennis Hopson	丹尼斯·霍普森\nDevin Brown	德文·布朗\nDominique Jones	多米尼克·琼斯\nDonald Sloan	唐纳德·斯隆\nDonte Greene	唐特·格林\nEd Pinckney	埃德·平克尼\nEric Gordon	埃里克·戈登\nEric Moreland	埃里克·莫兰德\nIan Mahinmi	伊安·马辛米\nIra Newble	伊拉·纽贝尔\nJason Caffey	杰森·卡菲\nJerome Jordan	杰罗姆·乔丹\nJoel Przybilla	乔尔·普尔兹比拉\nJohn Battle	约翰·巴特尔\nJohn Crotty	约翰·克罗蒂\nJohn Salley	约翰·塞利\nJon Leuer	乔恩·洛伊尔\nKevin Ollie	凯文·奥利\nKeyon Dooling	肯扬·杜林\nKyle Macy	凯尔·迈西\nLavoy Allen	拉沃伊·阿伦\nLes Jepsen	莱斯·杰布森\nLoren Woods	劳伦·伍兹\nLuke Walton	卢克·沃顿\nMichael Olowokandi	迈克尔·奥洛沃坎迪\nMike Smrek	迈克·斯姆瑞克\nMonte Morris	蒙特·莫里斯\nRasual Butler	拉苏·巴特勒\nTony Smith	托尼·史密斯\nTravis Diener	特拉维斯·迪纳尔\nTyronn Lue	泰伦·卢\nWayne Simien	韦恩·希米恩\nAnthony Avent	安东尼·埃文特\nAnthony Bowie	安东尼·鲍威\nAnthony Roberson	安东尼·罗伯森\nBilly Thompson	比利·汤普森\nBrent Price	布伦特·普莱斯\nBrian Cardinal	布里安·卡迪纳尔\nCasey Jacobsen	凯西·雅克布森\nChris Childs	克里斯·柴尔斯\nChucky Brown	查基·布朗\nCody Martin	科迪·马丁\nCole Aldrich	科尔·阿尔德里奇\nDan Gadzuric	丹·加祖里奇\nDario Saric	达里奥·萨里奇\nDarko Milicic	达科·米利西奇\nDavid Wingate	大卫·温盖特\nDick Cunningham	迪克·坎宁安\nEric Riley	埃里克·莱利\nGarrison Mathews	加里森·马修斯\nHarvey Catchings	哈维·凯奇\nIme Udoka	艾米·乌度卡\nJaren Jackson	贾伦·杰克逊\nJarvis Hayes	贾尔维斯·海斯\nJason Collins	杰森·科林斯\nJeff Ayres	杰夫·艾尔斯\nJeff Turner	杰夫·特纳\nJeremiah Robinson-Earl	杰雷米亚·罗宾逊·厄尔\nJoe Bryant	乔·布莱恩特\nJumaine Jones	朱梅因·琼斯\nLarry Drew	拉里·德鲁\nLarry Robinson	拉里·罗宾逊\nLawrence Roberts	劳伦斯·罗伯茨\nLazar Hayward	拉扎尔·海沃德\nMarkelle Fultz	马克尔·富尔茨\nMateen Cleaves	马汀·克里夫斯\nMichael Doleac	迈克尔·多里亚克\nMichael Holton	迈克尔·霍尔顿\nMichael Ruffin	迈克尔·鲁芬\nMichael Stewart	迈克尔·斯图尔特\nOmer Yurtseven	欧米尔·尤尔特塞文\nPepe Sanchez	佩佩·桑切兹\nRick Brunson	里克·布伦森\nRodney Buford	罗德尼·布福德\nTodd MacCulloch	托德·麦克洛奇\nTremaine Fowlkes	特里迈恩·福尔斯基\nTrenton Hassell	特伦顿·哈塞尔\nVincent Askew	文森特·艾斯丘\nWalt Hazzard	沃尔特·赫萨特\nWayne Cooper	韦恩·库珀\nZarko Cabarkapa	扎克·卡巴卡帕\nAnthony Bonner	安东尼·邦纳\nAntoine Carr	安托万·凯尔\nAntoine Rigaudeau	安托万·里高迪奥\nAntonio Burks	安东尼奥·伯克斯\nAntonio Harvey	安东尼奥·哈维\nBobby Jones	鲍比·琼斯\nBrad Sellers	布拉德·塞勒斯\nBrandon Rush	布兰登·拉什\nChris Engler	克里斯·恩格拉\nColby Jones	科尔比·琼斯\nCorie Blount	科里·布朗特\nDariq Whitehead	达里克·怀特海德\nDarnell Mee	达内尔·米\nDarrick Martin	达里克·马丁\nEarl Barron	厄尔·拜伦\nFennis Dembo	菲尼斯·登博\nGabe Pruitt	盖布·普鲁特\nGary Trent	加里·特伦特\nGeert Hammink	杰尔特·海明克\nGreg Fillmore	格雷格·菲尔摩尔\nGreg Ostertag	格雷格·奥斯特塔格\nHaywoode Workman	海伍德·沃克曼\nJames Michael McAdoo	詹姆斯·迈克尔·麦卡杜\nJamie Feick	贾米尔·法伊克\nJannero Pargo	杰尼罗·帕戈\nJohn Lucas III	约翰·卢卡斯三世\nJohnny Juzang	约翰尼·朱赞\nJon Barry	乔恩·巴里\nJosh Powell	约什·鲍威尔\nJud Buechler	朱德·布伊奇勒\nKareem Rush	卡里姆·拉什\nKeith Booth	基斯·布斯\nKenny Fields	桑蒂埃塔·菲尔兹\nKevin Brooks	凯文·布鲁克斯\nLinton Johnson	林顿·约翰逊\nMark Strickland	马克·斯特里克兰\nMike Harris	迈克·哈里斯\nMike Wilks	迈克·威尔克斯\nMonty Williams	蒙蒂·威廉姆斯\nOliver Miller	奥利弗·米勒\nOrlando Robinson	奥兰多·罗宾逊\nReggie Bullock Jr.	雷吉·布洛克\nReggie Geary	雷吉·吉尔里\nReggie Jackson	雷吉·杰克逊\nRoger Mason Jr.	罗杰·小梅森\nRusty LaRue	鲁斯蒂·拉鲁\nSasha Kaun	萨沙·考恩\nScott Brooks	斯科特·布鲁克斯\nSherell Ford	谢雷尔·福特\nSlava Medvedenko	斯拉瓦·梅德维登科\nTony Wroten	托尼·罗特恩\nTosan Evbuomwan	托森·埃夫布奥姆万\nWilliam Bedford	威廉·贝德福特\nWillie Reed	威利·里德\nYakhouba Diawara	亚休巴·迪亚瓦拉\nEarl Cureton	厄尔·克雷顿\nFrank Brickowski	弗朗克·布里克考斯基\nMatt Fish	马特·费什\nHerb Williams	赫伯·威廉姆斯\nBill Wennington	比尔·温宁顿\nGary Grant	加里·格兰特\nRoshown McLeod	罗肖恩·迈克里奥德\nDickey Simpkins	迪克·辛普金斯\nMatt Bullard	马特·布拉德\nMatt Geiger	马特·盖革\nChris Dudley	克里斯·杜德利\nEvan Eschmeyer	埃文·埃施迈耶\nGreg Foster	格雷格·福斯特\nMark Bryant	马克·布莱恩特\nPopeye Jones	普奥珀耶·琼斯\nNdudi Ebi	恩第·艾比\nTony Massenburg	托尼·麦森博格\nJohn Thomas	约翰·托马斯\nWalter McCarty	沃尔特·迈卡蒂\nJamal Sampson	贾马尔·桑普森\nDerek Anderson	德里克·安德森\nJacque Vaughn	杰奎·沃恩\nLindsey Hunter	林奇·亨特\nPatrick O'Bryant	帕特里克·奥布莱恩特\nRaja Bell	拉加·贝尔\nRoyal Ivey	罗耶尔·艾维\nDorell Wright	多雷尔·赖特\nShannon Brown	香农·布朗\nJordan McRae	乔丹·麦克雷\nMalcolm Miller	马尔科姆·米勒\nJules Bernard	朱尔斯·伯纳德\nKevon Harris	凯文·哈里斯\nMalik Williams	马利克·威廉姆斯\nJackson Rowe	杰克逊·罗\nAndersson Garcia	安德森·加西亚\nBobi Klintman	博比·克林特曼\nBuddy Boeheim	巴迪·博海姆\nDaQuan Jeffries	达坎·杰弗里斯\nDarius Brown II	达柳斯·布朗二世\nDeJon Jarreau	德容·雅罗\nIsaiah Stevens	以赛亚·斯蒂文斯\nJavonte Cooke	贾文特·库克\nKadary Richmond	卡达里·里奇蒙德\nLawson Lovering	劳森·洛弗林\nLucas Williamson	卢卡斯·威廉姆森\nLuke Travers	卢克·特拉弗斯\nN'Faly Dante	恩法利·丹特\nPayton Sandfort	佩顿·桑德福特\nSkal Labissière	斯凯尔·拉比希埃\nStanley Umude	斯坦利·乌姆德\nTrentyn Flowers	特伦汀·弗拉沃斯\nTyler Smith	泰勒·史密斯\nAndrew Bynum	安德鲁·拜纳姆\nAntoine Wright	安托万·赖特\nJoey Graham	乔伊·格拉汉姆\nNate Robinson	内特·罗宾逊\nFrancisco García	弗朗西斯科·加西亚\nJohan Petro	乔汉·佩特洛\nJason Maxiell	杰森·马克希尔\nRonny Turiaf	罗尼·图里亚夫\nVon Wafer	范·韦弗\nRyan Gomes	莱恩·戈麦斯\nOrien Greene	奥里恩·格林\nFabricio Oberto	法布里希奥·奥伯托\nDevin Green	德文·格林\nJawad Williams	杰瓦德·威廉姆斯\nEmanual Davis	埃玛奴奥尔·戴维斯\nStojko Vranković	斯托贾科·弗兰科维奇\nJuaquin Hawkins	朱阿奎因·霍金斯\nCarl Thomas	卡尔·托马斯\nGreg Dreiling	格雷格·德莱琳\nReggie Slater	雷吉·斯莱特\nDonald Hodge	唐纳德·霍奇\nLarry Stewart	拉里·斯图尔特\nStephen Howard	斯蒂芬·霍华德\nDavid Wood	大卫·伍德\nDavid Benoit	大卫·班诺特\nLloyd Daniels	罗伊德·丹尼尔斯\nŽeljko Rebrača	泽利科·雷布拉卡\nTracy Murray	特雷西·穆雷\nLarry Krystkowiak	拉里·克里斯科维亚克\nMike Brown	迈克·布朗\nEric Piatkowski	埃里克·皮亚考斯基\nTim Thomas	蒂姆·托马斯\nMaurice Taylor	莫里斯·泰勒\nBrevin Knight	布莱文·奈特\nAnthony Parker	安东尼·帕克\nMarc Jackson	马克·杰克逊\nPredrag Drobnjak	普莱德拉格·德罗布尼亚克\nMark Blount	马克·布朗特\nJuancho Hernangómez	胡安乔·埃尔南戈麦斯\nNicolás Laprovíttola	尼古拉斯·拉普罗维托拉\nNigel Hayes-Davis	奈杰尔·奈杰尔-海斯-戴维斯\nJack McVeigh	杰克·麦克维\nKaiser Gates	凯泽·盖茨\nRobert Franks	罗伯特·弗朗克斯\nJustin Robinson	贾斯汀·罗宾逊\nCam Reddish	卡姆·雷迪什\nMarques Bolden	马奎斯·博尔登\nMason Jones	梅森·琼斯\nJordan Ford	乔丹·福特\nZavier Simpson	扎维尔·辛普森\nMatt Ryan	马特·莱恩\nMarcus Bagley	马库斯·巴格利\nMatthew Hurt	马特·亨特\nRaiQuan Gray	雷坎·格雷\nJavonte Smart	贾文特·斯马特\nMalcolm Cazalon	马尔科姆·卡扎隆\nD.J. Carton	DJ·卡顿\nMalcolm Hill	马尔科姆·希尔\nHenri Drell	亨利·德雷尔\nIzaiah Brockington	以赛亚·布罗金顿\nTerquavion Smith	特奎维恩·史密斯\nJared Rhoden	贾里德·罗登\nIsaiah Wong	以赛亚·王\nJacob Toppin	雅各布·托平\nKeion Brooks Jr.	凯恩·布鲁克斯\nJavon Freeman-Liberty	贾文·弗里曼-利伯蒂\nJermaine Samuels	杰梅因·萨缪尔斯\nJaylen Sims	杰伦·西姆斯\nJustin Minaya	贾斯汀·米纳亚\nLester Quiñones	莱斯特·奎诺内斯\nDmytro Skapintsev	德米特罗·斯卡平采\nTaze Moore	泰兹·摩尔\nMaxwell Lewis	马克斯韦尔·刘易斯\nEmoni Bates	埃莫尼·贝茨\nAmari Bailey	阿马里·贝利\nRicky Council IV	里基·康斯尔\nKeyontae Johnson	基恩泰·约翰逊\nAdama Sanogo	阿达马·萨诺戈\nAlex Fudge	亚历克斯·富奇\nD'Moi Hodge	德莫伊·霍奇\nJaylen Martin	杰伦·马丁\nMarkquis Nowell	马奎斯·诺埃尔\nMark Sears	马克·西尔斯\nHunter Tyson	亨特·泰森\nAnton Watson	安顿·沃特森\nAndrew Funk	安德鲁·芬克\nTimmy Allen	汤米·阿伦\nLiam Robbins	利亚姆·罗宾斯\nNathan Mensah	纳坦·门萨\nDexter Dennis	德克斯特·丹尼斯\nOnuralp Bitim	奥努拉普·比特姆\nMiles Norris	迈尔斯·诺里斯\nMãozinha Pereira	毛齐哈·佩雷拉\nAlex Reese	亚历克斯·里斯\nUlrich Chomche	乌尔里希·乔姆切\nHunter Sallis	亨特·萨利斯\nCui Yongxi	崔永熙\nJesse Edwards	杰西·爱德华兹\nQuincy Olivari	昆西·奥利瓦里\nAlex Ducas	亚历克斯·杜卡斯\nMiles Kelly	迈尔斯·凯利\nSteve Henson	史蒂夫·亨森\nBrian Oliver	布里安·奥利弗\nBryce Drew	布莱斯·德鲁\nPat Garrity	帕特·加里蒂\nFelipe López	菲利普·洛佩兹\nVladimir Stepania	弗拉迪米尔·斯蒂潘尼亚\nAnsu Sesay	安苏·瑟塞\nShammond Williams	沙蒙德·威廉姆斯\nBruno Šundov	布鲁诺·桑多夫\nCuttino Mobley	卡蒂诺·莫布利\nJahidi White	贾希迪·怀特\nGreg Buckner	格雷格·巴克纳\nRyan Bowen	莱恩·鲍文\nMaceo Baston	马切奥·巴斯顿\nEarl Boykins	厄尔·博伊金斯\nJonathan Bender	乔纳森·本德尔\nDion Glover	迪昂·格洛弗\nJeff Foster	杰夫·福斯特\nScott Padgett	斯科特·帕吉特\nLaron Profit	拉隆·普罗菲特\nGordan Giriček	戈登·吉里塞克\nFrancisco Elson	弗朗西斯科·埃尔森\nLee Nailon	李·耐龙\nEddie Robinson	埃迪·罗宾逊\nMilt Palacio	米尔特·帕拉西奥\nDanny Ferry	丹尼·费里\nJamario Moon	贾马里奥·穆恩\nAdam Morrison	亚当·莫里森\nShelden Williams	谢尔顿·威廉姆斯\nRodney Carney	罗德尼·卡尼\nShawne Williams	肖恩·威廉姆斯\nRenaldo Balkman	罗纳尔多·巴尔克曼\nMaurice Ager	莫里斯·艾格\nSolomon Jones	所罗门·琼斯\nCraig Smith	克雷格·史密斯\nLou Amundson	路·阿蒙德森\nEugene Jeter	普尔·杰特\nJulian Wright	朱利安·赖特\nAl Thornton	艾尔·索顿\nAlando Tucker	艾伦多·塔克\nKyrylo Fesenko	凯莱洛·费申科\nDominic McGuire	多米尼克·马克圭尔\nMario West	马里奥·韦斯特\nJoe Alexander	乔·亚历山大\nD.J. White	DJ·怀特\nChris Douglas-Roberts	克里斯·道格拉斯-罗伯茨\nDarnell Jackson	达内尔·杰克逊\nBobby Brown	鲍比·布朗\nHamed Haddadi	哈马德·哈达迪\nGary Forbes	加里·福布斯\nByron Mullens	拜伦·穆伦斯\nChristian Eyenga	克里斯蒂安·埃因格\nJermaine Taylor	杰梅因·泰勒\nDaJuan Summers	达胡安·萨默斯\nJon Brockman	乔恩·布罗克曼\nA.J. Price	AJ·普莱斯\nLester Hudson	莱斯特·哈德森\nXavier Henry	泽维尔·亨利\nLarry Sanders	拉里·桑德斯\nCraig Brackins	克雷格·布莱金斯\nArmon Johnson	阿蒙·约翰逊\nAndy Rautins	安迪·劳汀斯\nGani Lawal	加尼·拉沃尔\nPape Sy	佩普·赛\nWillie Warren	威利·沃伦\nHamady N'Diaye	哈马迪·恩迪亚耶\nDerrick Caracter	德里克·凯瑞科特\nBen Uzoh	本·乌佐\nSherron Collins	谢隆·科林斯\nSamardo Samuels	斯玛多·赛缪尔斯\nJeff Adrien	杰夫·阿德里恩\nAndrew Goudelock	安德鲁·古德洛克\nXavier Silas	泽维尔·塞拉斯\nMarcus Fizer	马库斯·费泽尔\nDerMarr Johnson	德马尔·约翰逊\nChris Mihm	克里斯·米姆\nVasilije Micić	瓦西里耶·米西奇\nJérôme Moïso	杰罗姆·莫伊索\nCourtney Alexander	考特尼·亚历山大\nDonnell Harvey	唐尼尔·哈维\nDalibor Bagarić	戴利波尔·巴格里奇\nMamadou N'Diaye	玛玛多·恩迪亚耶\nPrimož Brezec	普里莫兹·布雷泽克\nLavor Postell	拉沃·普斯特尔\nOlumide Oyedeji	奥拉迈德·奥德杰\nRubén Wolkowyski	鲁本·沃克沃斯基\nMalik Allen	马利克·阿伦\nKwame Brown	夸梅·布朗\nEddy Curry	艾迪·库里\nDeSagana Diop	德萨盖纳·迪奥普\nRodney White	罗德尼·怀特\nVladimir Radmanović	弗拉迪米尔·拉德马诺维奇\nClarence Weatherspoon	克拉尔·韦瑟斯庞\nTroy Murphy	特洛伊·墨菲\nMichael Bradley	迈克尔·布拉德利\nJoseph Forte	约瑟夫·福瑞迪\nJeryl Sasser	杰伊尔·萨瑟\nMaurice Evans	莫里斯·埃文斯\nTerence Morris	特伦斯·莫里斯\nJeff Trepagnier	杰夫·特雷帕格尼尔\nBobby Simmons	鲍比·西蒙斯\nRuben Boumtje-Boumtje	鲁本·邦特杰\nJarron Collins	杰隆·科林斯\nKenny Satterfield	桑蒂埃塔·塞得菲尔德\nCharlie Bell	查理·贝尔\nDean Oliver	迪安·奥利弗\nChris Wilcox	克里斯·威尔科斯\nMelvin Ely	梅尔文·依莱\nFred Jones	弗雷德·琼斯\nBoštjan Nachbar	波斯简·纳克巴\nJiří Welsch	吉里·威尔什科\nRyan Humphrey	莱恩·汉弗雷\nQyntel Woods	昆特尔·伍兹\nChris Jefferies	克里斯·杰弗里斯\nDan Dickau	丹·迪考\nVincent Yarbrough	文森特·亚伯勒\nDavid Andersen	大卫·安德森\nRonald Murray	弗利普·穆雷\nChris Owens	克里斯·欧文斯\nTamar Slay	塔马尔·斯雷\nJ.R. Bremer	J.R.·布雷默\nPredrag Savović	普莱德拉格·萨沃维奇\nGreg Anderson	格雷格·安德森\nPat Burke	帕特·伯克\nMike Batiste	迈克·巴蒂斯特\nAdam Harrington	亚当·哈灵顿\nReggie Evans	雷吉·埃文斯\nMarcus Banks	马库斯·班克斯\nCarlos Delfino	卡洛斯·德尔菲诺\nMaciej Lampe	马奇·兰佩\nQuinton Ross	昆顿·罗斯\nHarvey Grant	哈维·格兰特\nMatt Carroll	马特·卡罗尔\nPavel Podkolzin	帕维尔·波德科尔金\nD.J. Mbenga	DJ·姆本加\nCharles Jones	查尔斯·琼斯\nEric Leckner	埃里克·莱克纳\nLedell Eackles	莱戴尔·伊凯尔斯\nAnthony Miller	安东尼·米勒\nRichard Dumas	理查德·大仲马/小仲马\nAnthony Peeler	安东尼·皮勒\nKevin Gamble	凯文·贾姆伯\nJoe Wolf	乔·沃尔夫\nAndy Toolson	安迪·图尔森\nTerry Mills	特里·米尔斯\nEric Montross	埃里克·蒙特罗斯\nElliot Perry	埃利奧特·佩里\nDerek Strong	德里克·斯特朗\nSam Mitchell	萨姆·米切尔\nJayson Williams	杰森·威廉姆斯\nPete Chilcutt	皮特·奇尔卡特\nWesley Person	韦斯利·佩森\nDoug Smith	道格·史密斯\nGheorghe Mureșan	乔治·穆雷桑\nMarty Conlon	马蒂·康伦\nJohn Amaechi	约翰·阿米奇\nCherokee Parks	切洛基·帕克斯\nMichael Curry	迈克尔·库里\nDon Reid	唐·里德\nAndrew DeClercq	安德鲁·德克莱克\nTravis Best	特拉维斯·贝斯特\nBob Thornton	鲍伯·索顿\nCedric Ceballos	塞德里克·塞巴洛斯\nSteve Bardo	斯蒂芬·巴尔德\nGerald Glass	杰拉德·格拉斯\nJerry Reynolds	杰里·雷诺兹\nGerald Wilkins	杰拉德·威尔金斯\nJeff Grayer	杰夫·格雷尔\nTyrone Corbin	泰隆·科尔宾\nTim Perry	蒂姆·佩里\nSedale Threatt	赛达勒·斯雷特\nBimbo Coles	比姆博·科尔斯\nRafael Addison	拉菲尔·爱迪生\nAnthony Goldwire	安东尼·哥德威尔\nSean Higgins	肖恩·希金斯\nEnnis Whatley	埃尼斯·威特利\nSamaki Walker	萨马基·沃克\nVitaly Potapenko	维塔利·波塔彭科\nJerome Williams	杰罗姆·威廉姆斯\nPriest Lauderdale	普莱斯特·劳德代尔\nTravis Knight	特拉维斯·奈特\nRon Grandison	罗尼·格兰迪森\nEfthimios Rentzias	伊夫尼米奥斯·伦特基亚斯\nMoochie Norris	穆奇·诺里斯\nDale Ellis	达勒·埃利斯\nXavier McDaniel	泽维尔·麦克丹尼尔\nJoe Smith	乔·史密斯\nMalik Beasley	马利克·比斯利\nBrandon Clarke	布兰登·克拉克\nWayman Tisdale	瓦伊曼·提斯代尔\nBenoit Benjamin	贝诺特·本杰明\nArmen Gilliam	阿尔蒙·吉列姆\nPervis Ellison	佩维斯·埃里森\nAndre Iguodala	安德烈·伊戈达拉\nTayshaun Prince	泰肖恩·普林斯\nWang Zhizhi	王治郅\nMengke Bateer	蒙克·巴特尔\nSun Yue	孙悦\nZhou Qi	周琦\nDing Yanyuhang	丁彦雨航\nCole Swider	科尔·斯威德\nWenyen Gabriel	韦尼恩·加布里埃尔\nJuan Toscano-Anderson	胡安·托斯卡诺-安德森\nRasheed Wallace	拉希德·华莱士".split("\n").map((row) => ["", ...row.split("	")])
		};
	})();
	d["playerJerseyNumbers"] = (function() {
		return {
			version: 1,
			numbers: Object.fromEntries("aba:bob-netolicky=o|draft2026:jack-kayil=7|draft2026:lajae-jones=a|draft2026:malique-lewis=x|draft2026:narcisse-ngoy=2m|draft2026:richie-saunders=f|draft2026:trey-kaufman-renn=4|draft2026:tyler-nickel=o|draft2026:vsevolod-ishchenko=n|rs=1d|ru=4|25d3=14|rx=16,17|ry=w|2t=5|260i=c|260k=3|260o=9|260q=v|260r=h|260w=l,3|260x=c|260y=m|2610=b|2612=4,2,3,a,5,8|2614=w|2615=2,d,9|2616=a|2617=1i|2619=s|261a=p|261i=l,e,w|261j=r|261k=1|261l=b|261u=0|261v=4,8,f,x|261y=0,5|2620=18|262h=7,l|262y=5|263d=b|263i=v|2643=4|2644=18,16|264h=f,5,9,b|sf=f|so=8|st=1g,b|su=t|2w=~,7|2x=9|tj=u|to=1e|2z=e,3,9,2|tt=z|u8=h|31=p|ub=1j|uq=z|33=3|uu=u,5,v,l|uw=6|uy=2|v6=l|v9=n|vc=17,y,18|vi=1e,8,9|38=7|39=o,p|3c=8|3d=x|3f=e,c,9|3g=l|3k=l|3p=4|3q=7|3s=2l|11x=y,z,w,v|3t=3|3u=u|12c=o,18,p|12d=p|3w=5|13l=x,18,1j,f,y|142=b|144=1f|149=x|41=v,z,u,3|14a=w|14d=6|14g=e|42=u|14k=16|14w=o|14y=16,7|151=c|153=1g|15j=l|15k=2|15l=1|15m=m|f=1g|15p=7|15q=v|15r=1|15t=9|15v=1|15w=n,2,o|15y=2|161=1u|163=i|165=o|167=15|169=b|16a=m|16j=18|16l=8|16o=o,3,1,5|16t=l,m,k,o|16u=e|170=f|17b=18|4c=x,z,1j|17f=7|17h=18|4d=c|17t=4|18a=9|18h=5|18n=p,6,b,g|192=m|yuqp=5|yur0=5|yur1=w|yur5=~|yur6=a|yur8=f|yura=1|yurb=3|yurc=15|yurf=2n|yurg=1j|yurp=o|yus0=l|yusc=m|yush=x|yuss=~|yutv=d|yvys=p|yvyu=b|yvyw=5|yvyz=8|yvz1=8|yvz2=3|yvz5=u|yvz6=h|yvz7=8|yvz9=5|yvza=r|yvzb=j|yvzc=c|yvzj=7|yw01=w|yw04=0|yw07=17|yw1b=15|yw1c=s|yw1e=14|yw1f=2|yw1k=5|yw2v=a|yw30=5|yw4g=9|ywgd=q|ywge=2|ywgg=4|ywgh=0|ywgi=0|ywgj=1|ywgm=n|ywgq=19|ywgr=a|ywgs=c|ywgt=k|ywgw=8|ywgy=v|ywh1=d|ywh4=1j|ywh8=d|ywha=i|ywhd=9|ywhg=3|ywhr=3|ywhu=3|ywhw=b|ywic=7|ywip=p|ywj7=e|ywk6=b|ywww=8|ywwz=z|ywx0=b|ywx5=p|ywx6=0|ywx7=b|ywx9=b|ywxb=2|ywxc=y|ywxe=0|ywxj=2|ywxo=0|ywxp=r|ywxr=k|ywxx=g|ywxy=1|ywy1=8|ywy4=a|ywy6=k|ywy8=h|ywyb=4|ywyc=a|ywyd=18|ywye=m|ywyi=5|ywyk=2|ywyl=l|ywym=g|ywyn=p|ywyq=y|ywyr=3|ywys=5|ywyt=25|ywzc=z|ywzl=z|ywzo=s|yx0q=1m|yx13=v|yx1m=1j|yx2i=0|yx40=4|yx4g=4|yx4i=j|yx6o=7|yxen=2|yxet=2r|yxeu=0|yxey=j|yxez=e|yxf2=2|yxf6=o|yxf8=5|yxfa=2|yxff=1|yxfg=9|yxfh=7|yxfi=c|yxfj=f|yxfk=3|yxfm=f|yxfo=a|yxfp=b|yxfq=7|yxfr=b|yxfs=3|yxfx=7|yxfy=s|yxg3=9|yxg4=5|yxg7=l|yxg8=5|yxgc=2|yxgd=n|yxgp=3|yxgq=2g|yxgr=b|yxgw=4|yxh0=2|yxhw=c|yxi3=1j|yxi6=o|yxib=w|yxiu=v|yxua=5|yxub=1|yxuc=b|yxud=7|yxue=8|yxuf=1|yxug=h|yxuh=0|yxui=o|yxuj=z|yxuk=18|yxul=9|yxum=n|yxun=2|yxuq=0|yxus=15|yxuu=a|yxuv=3|yxv0=p|yxv3=s|yxv4=m|yxv5=5|yxv6=7|yxva=b|yxvc=u|yxve=b|yxvk=8|yxvl=e|yxvq=q|yxvt=3|yxvy=f|yxw0=4|yxw4=o|yxw6=3|yxwh=5|yxwl=d|yxwp=r|yxww=8|yxwz=v|yxx4=g|yxxo=8|yxxp=z|yxyf=1p|yxyi=c|yxyq=17|yxze=w|yy4e=p|yy4h=2|yy4i=p|yy4k=m|yy4l=b|yy4m=u|yy4o=d|yy4q=8|yy4s=2|yy4t=4|yy4u=7|yy4v=n|yy4w=n|yy4x=4|yy50=x|yy51=k|yy53=9|yy54=1|yy59=o|yy5a=2|yy5b=f|yy5c=o|yy5e=k|yy5g=0|yy5j=4|yy5k=1g|yy5m=9|yy5o=1i|yy5p=u|yy5q=1j|yy5t=u|yy5u=s|yy5v=~|yy5x=3|yy5z=y|yy63=i|yy66=1|yy67=4|yy68=m|yy6b=2|yy6c=4|yy6e=l|yy6k=9|yy6m=1|yy6o=l|yy6q=3|yy6r=f|yy6y=3|yy6z=u|yy73=a|yy75=19|yy7b=5|yy7j=0|yy7n=w|yy7o=5|yy7t=h|yy82=e|yy90=n|yy93=b|yy94=c|yy97=g|yy98=5|yy9a=7|yy9b=~|yybs=x|yycb=2|yycs=t|yyda=x|yyfl=25|19b=1j|yyk5=n|yyk6=5|yyk7=a|yyk8=7|yyk9=9|yykb=d|yykd=h|yyke=e|yykf=c|yykg=1|yykh=0|yyki=h|yykj=5|yykk=0|yykl=f|yykm=k|yykn=e|yykq=8|yykr=7|yyks=n|yykt=e|yykv=6|yykw=4|yykx=b|yykz=h|yyl0=3|yyl2=2|yyl3=1j|yyl4=0|yyl7=y|yyl8=z|yyl9=x|yylx=d|yylz=b|yym5=e|yym6=h|yym7=i|yym9=~|yyma=o|yymc=l|yymd=n|yyn1=8|yyn3=d|yyn4=o|yyn8=8|yyn9=z|yynb=l|yynd=2|yyne=f|yynf=3|yyng=8|yynh=n|yynj=i|yynk=x|yynl=e|yynm=w|yynn=j|yynp=c|yynq=c|yynr=19|yyny=p|yyo0=0|yyo9=0|yyob=i|yyod=t|yyoe=5|yyof=11|yyog=1j|yyoi=z|yyon=h|yyop=~|yyos=k|yyou=e|yypk=8|yypx=u|yypz=a|yyq7=m|yyqh=2j|yyqj=0|yyqy=g|yyr2=t|yyrb=1|yys0=15|yysa=4|yyu3=i|yyu9=u|yyui=j|4k=1,b|z6qx=1|z6qy=o|z6qz=m|z6r0=1|z6r1=9|z6r2=0|z6r3=1|z6r4=l|z6r5=19|z6r7=1|z6r8=5|z6r9=m|z6ra=3|z6rd=r|z6re=o|z6rf=4|z6rg=d|z6rh=n|z6ri=2|z6rj=1|z6rl=s|z6rm=l|z6rn=0|z6ro=~|z6rp=k|z6rq=l|z6rr=a|z6rt=u|z6ru=o|z6rv=x|z6rw=7|z6rx=e|z6s0=e|z6s1=e|z6s3=e|z6s4=18|z6s5=i|z6s6=b|z6s7=1b|z6s8=y|z6sb=9|z6sd=m|z6sf=k|z6sh=g|z6sj=4|z6sk=2|z6sl=i|z6sm=l|z6sn=q|z6sr=i|z6ss=z|z6su=~|z6sv=r|z6t0=m|z6t3=n|z6t7=k|z6t8=h|z6ta=g|z6td=5|z6te=2|z6tg=9|z6ti=4|z6tk=5|z6tq=1|z6tr=1j|z6tu=c|z6tx=j|z6tz=o|z6u0=5|z6u1=s|z6u8=e|z6uq=5|z6us=d|z6uv=a|z6uz=0|z6v2=9|z6v5=b|z6vg=x|z6vh=i|z6vp=v|z6w2=l|z6x2=9|z6x7=h|z6xc=0|z6ya=p|z6yt=g|z6z2=1e|z6zh=z|z6zs=1t|z70i=18|z70y=f|z76a=a|z76b=k|z76c=18|z76d=4|z76e=9|z76f=f|z76g=5|z76h=7|z76i=e|z76j=7|z76k=8|z76l=m|z76m=n|z76n=2|z76o=3|z76p=i|z76q=l|z76r=v|z76s=9|z76t=c|z76u=d|z76v=m|z76w=9|z76x=k|z76y=19|z770=x|z771=o|z78p=b|z78q=0|z78r=n|z78s=b|z78t=p|z78u=7|z78w=g|z78x=o|z78y=p|z78z=9|z791=p|z792=8|z793=4|z796=e|z797=a|z798=5|z79a=l|z79b=2|z79c=d|z79d=5|z79l=0|z79m=2|z79q=f|z79r=4|z79s=r|z79t=o|z79x=f|z79z=x|z7a0=4|z7a2=i|z7a4=2|z7a7=e|z7a8=l|z7aa=p|z7ab=3|z7ac=k|z7ar=25|z7b6=c|z7bb=15|z7bf=h|z7bl=z|z7bm=o|z7bx=l|z7c4=a|z7ch=x|z7ck=~|z7cq=y|z7d2=x|z7d4=u|z7d5=2g|z7du=8|z7mj=w|z7mk=2|z7ml=25|z7mm=j|z7mn=0|z7mo=c|z7mp=d|z7mq=c|z7mr=7|z7ms=m|z7mt=k|z7mu=e|z7mv=o|z7mw=8|z7mx=p|z7mz=b|z7n0=r|z7n2=x|z7n3=a|z7n4=s|z7n5=1|z7n6=j|z7n7=u|z7n8=b|z7n9=2l|z7na=7|z7nd=25|z7ne=2|z7nf=16|z7ng=1|z7nh=e|z7ni=o|z7nj=25|z7nk=7|z7nl=n|z7nm=d|z7nn=4|z7no=1e|z7np=1f|z7nq=e|z7nt=~|z7nw=e|z7nx=m|z7o9=g|z7ob=n|z7oe=8|z7of=18|z7og=x|z7oi=a|z7ol=18|z7om=1j|z7oo=4|z7or=d|z7ou=7|z7ov=w|z7ow=w|z7p1=1f|z7p3=o|z7p6=1|z7p7=e|z7pa=l|z7pg=9|z7ph=e|z7pi=1b|z7pj=~|z7pm=3|z7pn=1|z7pr=3|z7pu=4|z7pw=n|z7pz=1|z7r3=4|z7rc=l|z7re=i|z7rk=u|z7s7=m|z7sc=v|z7sk=3|z7su=8|z7th=z|z7ul=y|z7v0=8|z7va=d|z7y1=t|z81u=k|z827=4|z828=m|z829=r|z82a=8|z82b=5|z82c=4|z82d=1|z82e=0|z82f=0|z82g=c|z82h=f|z82i=17|z82j=m|z851=f|z852=z|z854=m|z857=5|z858=e|z859=5|z85b=m|z85c=i|z85m=f|z85s=n|z85u=9|z85v=d|z85y=a|z860=k|z863=1j|z864=y|z867=h|z868=3|z869=4|z86b=a|z86e=8|z86k=3|z86n=y|z86o=c|z86q=2|z86s=u|z86t=4|z86v=2|z86w=f|z878=x|z87a=y|z87b=u|z87c=2|z87d=p|z87f=b|z87y=z|z884=c|z885=o|z888=d|z88b=d|z88h=19|z88i=2|z88l=2|z88o=13|z893=2|z8al=e|z8am=4|z8at=4|z8b0=a|z8b3=1|z8b8=2|z8be=8|z8bg=c|z8bk=2n|z8bu=d|z8by=v|z8c1=5|z8ci=1|z8cw=1f|z8dh=b|4l=y|4m=4|1ab=c|1ao=v,2|1ar=p|h=m|4q=z,1h|1bh=15|1bi=k|1bj=9|1bk=7,x,4|1bl=f|1bn=1j,2,18,3|1bo=l,k,w,0|1bp=15|1bq=y|1br=o|1bs=1f|1bw=b,o,h|1bx=c|1bz=8|1c0=7|4t=2|1c3=a|1c4=d|1c5=7|1c7=b|1c9=d|1ca=19,5,4,9,h|4u=a|1cc=9|1ce=3|1cf=e|1cj=b|1cl=w|4v=1h|1cn=1j|4w=4|1cx=7|1cy=w,o,3|1cz=16,w,14|1d2=9|4x=1,e|4z=n|50=b,c,m,p|1e0=j|1e2=1g|51=u|1fb=15|55=4|1fh=p,7,4|1fr=6|57=y,z|1ga=16|1gb=3|1gc=2d|1gd=7|1ge=9|1gf=a|1gg=w|1gh=o|1gi=v|1gj=3|1gm=1e|1gp=11|1gr=15|1gt=5,m,1|1gu=a|1gw=j|1gx=1b,f|1h0=k|1h1=y,z|1h5=1f|1h7=~|1h8=1g|1hb=3,7,9|5c=9|1hd=2|1he=1k,g,9,8|1hg=1i,4,x|1hk=b|5d=h|1hq=2|1hu=k|5e=d|1i0=w|1i8=j|1ic=e|1ig=3|5h=2|5i=z|5j=y,2,7|2=4,~,b|4adt=9|4aw9=7,25,9|4awa=l|4awb=6|4awd=x|4awe=3|4awg=m|4awh=d|4awj=h|4awl=i|4awm=b|4awo=p,a|4awp=3|4aws=w|4awt=1|4aww=7|4awx=6,c,q,1|4ax0=d,f|4ax7=k,l,n,g,6|4ax8=18|4axb=2b|4axc=b|4axh=1|4axm=8|4axo=7|4axp=1,f,5,1e,k|4ay3=h|4ay9=5|4ayd=9|4ayi=5|4ayv=1g|5l=e|4b79=k|4b7a=7|4b7b=k|4b7c=18|4b7d=w|4b7e=9|4b7f=d|4b7h=1j|4b7l=e|4b7m=n|4b7t=e|4b7u=a|4b7w=5|4b7y=u|4b80=1b|4b81=f|4b83=7|4b84=d|4b87=0|4b8a=18|4b8j=h|4b8k=e|4b8y=u|4b9o=w|4b9y=6|4bj1=n|4bj2=i|4bj3=16|4bj5=a|4bj6=k|4bj8=b|4bjb=4|4bje=5|4bjf=y|4bjg=~|4bjj=y|4bjm=9,7,p|4bjn=x|4bjo=7|4bjp=~|4bjq=d|4bjr=8|4bjw=6|4bjz=6|4bk0=3|4bk4=e|4bkg=15|4bkj=e|4bks=6|4bkw=2q|4bpy=3|4bt9=2j|4btb=1|4btf=u|4bti=a|4bto=3|4btp=g|4btq=5|4btu=2|4btx=u|4btz=1v|4bu3=2g|4bu5=j|4bu6=8,3|4bu7=x|4bu9=z|4buc=14|4buf=k|4buk=e,4|4bup=m,c,l,1|4bus=2g|4buv=e|5m=n,1,e|4bwy=h|4c42=2,1,b|4c43=1|4c46=4|4c4a=x|4c4b=8|4c4c=19|4c4d=d,4,7|4c4e=l|4c4g=8,9|4c4m=x|4c4q=f|4c4r=3|4c4v=w,b|4c4z=l|4c50=7|4c54=b|4c55=2|4c5a=9|4c5f=v|4c5l=j|4c5m=d|4c5o=14|4c5q=19|4c5u=i|4c5w=f|4c5x=l|4c5z=h|4c63=b|4c64=x|4c67=4,8,c|4ce1=b|4ce4=d|4ce5=h|4ce7=i|4ce9=1,f,8,y|4ceb=b|4cef=2|4ceg=9|4ceh=l,4,9,1,a|4cej=n|4ceo=0|4cet=a|4ceu=a|4cf4=u|4cfa=0|4cfe=5|4ckm=9|5n=a|1ke=6,4,2,3|4cp0=n|4cp2=0|4cp5=0|4cp7=0|4cp8=14|4cpo=5|4cpt=v|4cpy=n|4cq2=k|4cqu=e,m,9|4cs2=17|1kh=l|4cxi=1a|1ki=3|4czw=3|4czz=8|4d0a=8|4d0c=3|4d0e=19|4d0i=m,w|4d0l=p|4d0p=r|1kj=1|4d0s=c|4d0t=a|4d0z=7|4d1d=8|4d1g=9,18,i|4d28=v|1kk=4|4d4w=17|1kl=1|1km=a|4dbr=1g|4dbt=8|1kn=1j|4dbx=4|4dbz=~|4dca=b|4dck=9|4dcm=7|4dcs=w|4dcv=10|4dcx=c|4dcz=7|4dd4=u|4dd9=e|4ddc=m|4dde=l|4ddh=0|4ddl=f|4ddr=9|4def=u|4deg=v|4dei=u|4dej=i|4den=f|5o=e|1ko=5,6,7|4dep=7|4dgc=7|1kp=10|1kq=w|1kr=o,8|4drc=9|1kt=f|1kv=1j|1kx=c|1ky=o,9,16|1kz=1,4,18|1l0=2k|1l1=b|1l2=p|1l3=y|1l4=9|1l6=z|1l7=l|1lb=25|1lf=1j|1lg=7|1lj=~|1lk=m|1ll=z|5s=s|5t=u|1ma=3|l=1e|5u=7|1mi=19|1n0=z|5x=x,y,w,b|1n6=c|1nd=5,8,3|1nj=6|60=k|63=f,8|1p2=1i|1p3=6|m=19|1p4=g|1p5=2,y,1g,6|1p6=n|1p7=v|1p9=2|1pa=3|1pb=v,2,7,6,1j|1pd=25|65=u|1pe=m|1pf=1,3,7,u,e,6|1pg=19|1pi=5|1pj=2q|1pk=1e|1pl=x|1pm=14|1pn=5|1po=1|1pq=19|1pt=9|1px=8|1py=6|1q7=18|68=6|1q8=a|1qa=18,14,n|1qb=o|1qc=4|1qe=d|1qi=l|1qm=x|1qp=18|1qs=v,k|1qt=b|6c=w|6d=1h|1rq=y|n=a|1tc=2|1tp=f,b,1,c,7,~|1tq=t,b|6m=w,16,14|6n=f,5,2|1ul=b|1uo=2i|1ur=16|1us=18|1ut=5|1uu=v|1uv=1|1uw=4|1uy=2|1uz=7|1v0=18|1v3=o|1v4=l,4|1v5=6|1v6=n|1vb=6|1vc=a|1vf=v,8,i,l|1vg=3|1vh=1e|6r=2|1vi=5|1vj=d|1vo=6|6s=7|1vs=m|1vt=7|1vu=k|1vv=p|1vy=i|1vz=f,8,w,9|1w1=4,e,14|1w4=9|1w5=4|1w9=c,2,f,7,5|6u=0|1wl=b|6v=4|1wn=8,o|6w=9|1x0=w|1x8=l|1xh=u|6z=w|70=w|1yl=h|1yo=n|1yp=d,v,2r,q|1yq=7|1yr=1|1ys=3|1yt=z|73=x|1yx=m|1yy=k|1yz=4|1z0=f|1z4=b|1z5=3|1z6=3|1z7=u|1z8=x|1zb=17|1zc=a|1zd=18|1ze=l|1zf=j|1zg=5,8|1zh=f|1zi=o,20,s,9|1zj=4|76=1j|1zt=r|1zu=4|1zw=f|1zy=1g|200=1|202=q|q=d|20p=14|20w=d,6,3|7d=18|225=1i|22f=v,3,d,x|22u=l|7i=1i|7j=2|23u=13|23x=y|240=9|242=9|248=p|24a=5,6|24b=l|24c=b|24d=15|7n=k|24e=o|24i=16,9,o|24j=n|24l=j|24o=h,i|24u=1|24v=10,c,b,7|7q=2|25g=s|7r=r|s=5,2|7t=16,1j,1b|7v=1,b,a|279=u|7z=1j|80=5|81=l|83=1i|84=2,y,9,15|85=1i|88=h|89=x|8b=3|u=7|8e=a|8g=c|8h=~|8t=9|8z=17|90=8|94=4|96=p,5,f,6|99=z,y,14|9b=z|9f=7|9h=o,16,6,17,c,n,h,u|9i=5|9l=u|z=18|9r=x|9t=a|9v=u,4,7,h,2|9w=y|9y=p,1,7|9z=1g|10=26|a1=u|a3=18|a9=l,h|ab=5,6|af=y,7|ag=~|ai=3|ak=y,e,9|an=d,9,c|aq=y,l,2,5,1|at=7|b1=v|b3=19|b4=u|b6=19|b8=~|ba=y|15=x|bk=y,9|bl=16|bm=2|16=5|bo=1j|bq=6|bz=14|c0=o|c1=1g|c4=5|ca=16,17,t|cd=a|cg=6,19,1a|ck=y|co=19|cq=a|ct=1i|cz=5|d0=h,k|d1=o|1b=n|d2=p|d7=y|1d=25|1f=1|1g=o,l,4,e|1h=h|1i=8,0|1j=o,p,7,1e,u,14,v|1k=k|1l=z,8,7,d,1,l|cuyp=16|cuyr=e|cuyt=g|cuyu=a|cuz0=2r|cuz1=o|cuz2=1h|cuz3=e|1p=7,b,e,l|1s=e|1v=c,k,l|io=1e|iv=z|iw=d|j1=18|j2=y|j4=c,k,y|j6=1g|j8=1j,19|j9=1|jc=6|jd=w|je=8,m|jf=h|1y=p|jj=14,18|jo=l|jr=16|ju=14|jx=b|jy=k|20=7,c,h,d|k2=y|k6=1|k7=k|21=i|kb=~,13|kf=1e|ki=y|kj=u,10|kx=0|ky=o|l1=3|24=n|l4=p,7,c|1mn5=u|1mn7=x|1mnf=x|1mnk=7|1mnl=m|1mnv=16|1mom=1|1moo=b|1mpp=k|1mpt=p|l5=1g|1mq3=c|1mqn=m|1mqu=14|1mqy=0|1mr4=8|1mrc=u|1mrm=h,19,e,f,a|1mrq=l|1mru=c|1ms0=m|l6=18|1mtl=o|1mtz=19|1muh=17|1muo=w|1mv6=m|l7=y|1mvx=a|1mw9=r|1mws=y|1mx6=o|1mx9=16|1mxj=d|1mxt=a|1mxu=f|1my0=9|l8=1e|1myt=k|1mzd=16|1mzg=l|1mzp=16|1mzq=l|1mzy=i|1n0l=j|1n0n=w|1n0x=k|1n0z=a|l9=x|1n10=a|1n12=y|1n14=4|1n1g=f|1n1i=m|1n1q=g|1n23=1e|1n29=m|1n2g=y|1n3b=1i|1n3r=a|la=p|1n48=a,v|1n4n=1h|1n5o=f|1n5q=1e|1n5t=2|1n60=e|1n61=6|1n6x=1i|1n6z=y|1n7a=c|1n7y=a|1n81=l|1n9g=18|1n9x=m,4,p,z|1na2=17|1na8=p|1nbg=l|1nbm=f|1nbr=z|1nbu=z|ld=b|1nc6=j|1ncg=g|1ne2=h|1ne4=16|1neb=b|1ned=o|1nef=16|1nek=f|1nf8=u|1nff=w|1nfu=e|1ng7=6|1nge=k|1ngu=g|1ngy=n|1nhh=i,h,e,m,u,z|1nhl=18|1nhu=h|1nih=1f|1nit=3|1niu=w|1njc=8|1njj=f|1njr=r|1nk9=o|1nkc=o|1nlq=9|1nm8=u|1nny=18|1noc=z|1npc=l|1npd=1h|1npg=1|1nqc=a|1nqi=w|1nqk=k|1nr2=18|1nrd=o|1nrn=7|1nrr=o|1nsc=1|1nsq=b|1nto=u|1ntp=e|1nua=5|1nvz=y|1nw2=1e|1nwa=4|1nwh=~|1nxh=n|1nxx=m|1ny1=15|1nyx=a|1nzr=a|1o1n=4|1o1o=5|1o2c=19|1o2d=3|1o2f=9|1o3b=5|ln=15|1o41=i|1o4p=j|1o56=18|1o5x=1e|1o6h=l|1o72=u|1o7d=5|1o7t=1e|1o7z=4|1o81=6|1o87=1e|1o8s=4|1o9d=b|lp=1j|1o9q=4|1oa6=l|1oaj=19|1oaq=c|1oat=17|1oau=d|1ob1=18|1obh=4|1oby=4|lq=2|1oc8=7|1oca=7|lr=y,x,17,14|1of4=a|1ofa=o|1ofi=b|1ofq=x|1ofv=17|1oge=19|1ogx=7|1oh3=6|1oh9=v|1ohk=15|1ohq=5|1ohw=1j|1ohy=4|1oi9=b|1oir=p|1oj6=w|1ok2=8|1okh=18|1okk=18|1oku=a|1ol4=l|1ole=j|1olg=1g|1olx=1|lu=l,9|1onc=w|lv=y|lw=19|29=k|2a=n,y,7|2c=8|2d=p|2f=1j|2h=v|or=x|os=4|ot=n|ou=m|ov=n,x|ow=a|ox=y,n|oz=p|9=2|p0=1e,6,m|p1=1g|p2=c|p3=17|p4=h|p6=e,3|pb=14|pc=7|pd=2|pf=1i|pg=18|pk=19|pl=17|pm=15|pn=8|po=5,f,9,7,4|pp=3,f,9,j,o|pq=7|pr=g|2l=18|pu=18|pw=3|py=18|pz=y,3,2,9|q1=x|q2=2|q4=p,n,z|q5=3,2,1,4,8|qb=3|qc=n|qd=3|2n=9|qe=8|qf=y|qg=o|qh=1j|qi=u|qj=1g,1j,5|qm=k|qn=a|2o=c|qq=0|qt=6|qu=v|qw=u|qx=18|2p=k|r5=o|r6=g|r7=7|2q=5|r8=b|r9=e|rb=p|ri=9|rm=e".split("|").map((row) => {
				const [id, numbers] = row.split("=");
				return [id.includes(":") ? id : "nba:" + parseInt(id, 36), numbers.split(",").map((n) => n === "~" ? "00" : parseInt(n, 36).toString())];
			}))
		};
	})();
	d["retiredLegendMeasurements"] = (function() {
		return { players: "1mn7 62 2u|qf 5g 2l|1yq 5l 30|1mom 55 1w|1moo 5d 2e|lv 5i 36|cuz1 5l 2l|1mqn 5g 2u|1mrq 5b 2a|149 5q 2s|1mxj 60 35|cuyr 55 27|1mzy 5q 2w|1n0n 5i 2n|1n29 5i 2s|h 5l 2t|1n61 5l 2j|3d 5x 38|1n7y 5d 2j|1n9g 5l 2a|1nbm 58 27|1ne2 5g 2k|1neb 5q 2z|qb 53 23|1niu 5q 2s|1nkc 5d 2i|ot 5i 2q|1nqi 5n 2w|70 5q 39|1nrd 5s 2q|1nrn 5g 2h|1nsq 5q 2n|14a 5s 2n|cuz0 5s 33|b1 5l 2g|cuyu 5b 2c|qn 5b 29|ba 60 43|4l 5x 38|8h 60 33|260k 53 27|1k 5d 2e|1o2f 5q 2l|q1 5n 2v|1o4p 5s 2z|cuz3 5g 2l|l8 60 35|n 5l 2n|1o81 5s 2q|1o8s 5n 2g|1oa6 55 27|8g 55 27|1ofi 55 2a|cuyp 5v 2u|1ohk 5l 33|1oj6 5v 2n|1okh 5b 27|4bj2 5d 2j|1ole 55 2a|v6 5n 2w|14k 5q 2u|1pt 58 2c|1bl 5i 2s|15r 5n 2u|1ul 6a 3x|2f 62 3a|73 5n 2u|15l 5b 2n|55 5s 33|89 5s 3a|bz 5s 3j|1ut 5s 33|ow 53 2g|4bj1 5b 2j|4awa 5v 35|4awt 55 2a|4b7e 5x 35".split("|").map((row) => {
			const [id, heightCm, weightKg] = row.split(" ").map((value) => parseInt(value, 36));
			return {
				sourcePlayerId: "nba:" + id,
				heightCm,
				weightKg
			};
		}) };
	})();
	d["retiredLegend2kRatings"] = JSON.parse("{\"players\":[{\"sourcePlayerId\":\"nba:76003\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":73,\"finishing\":94,\"playmaking\":57,\"perimeterDefense\":76,\"interiorDefense\":94,\"rebounding\":98,\"athleticism\":85,\"basketballIq\":92},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:951\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":96,\"finishing\":76,\"playmaking\":85,\"perimeterDefense\":83,\"interiorDefense\":55,\"rebounding\":58,\"athleticism\":87,\"basketballIq\":90},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:2546\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":92,\"finishing\":81,\"playmaking\":87,\"perimeterDefense\":78,\"interiorDefense\":74,\"rebounding\":83,\"athleticism\":87,\"basketballIq\":89},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:76054\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":89,\"finishing\":67,\"playmaking\":94,\"perimeterDefense\":78,\"interiorDefense\":49,\"rebounding\":30,\"athleticism\":90,\"basketballIq\":89},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:76056\",\"peakOverall\":91,\"peakAttributes\":{\"shooting\":92,\"finishing\":77,\"playmaking\":76,\"perimeterDefense\":91,\"interiorDefense\":65,\"rebounding\":88,\"athleticism\":86,\"basketballIq\":93},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:600013\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":91,\"finishing\":87,\"playmaking\":82,\"perimeterDefense\":83,\"interiorDefense\":81,\"rebounding\":85,\"athleticism\":86,\"basketballIq\":88},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:76127\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":93,\"finishing\":88,\"playmaking\":81,\"perimeterDefense\":89,\"interiorDefense\":84,\"rebounding\":95,\"athleticism\":91,\"basketballIq\":92},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:76166\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":88,\"finishing\":67,\"playmaking\":90,\"perimeterDefense\":84,\"interiorDefense\":55,\"rebounding\":44,\"athleticism\":87,\"basketballIq\":89},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:1449\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":97,\"finishing\":74,\"playmaking\":85,\"perimeterDefense\":88,\"interiorDefense\":77,\"rebounding\":76,\"athleticism\":77,\"basketballIq\":98},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:977\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":93,\"finishing\":84,\"playmaking\":89,\"perimeterDefense\":91,\"interiorDefense\":71,\"rebounding\":51,\"athleticism\":90,\"basketballIq\":97},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:76375\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":71,\"finishing\":92,\"playmaking\":60,\"perimeterDefense\":72,\"interiorDefense\":95,\"rebounding\":99,\"athleticism\":88,\"basketballIq\":91},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:600003\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":94,\"finishing\":64,\"playmaking\":96,\"perimeterDefense\":91,\"interiorDefense\":50,\"rebounding\":75,\"athleticism\":86,\"basketballIq\":94},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:76462\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":88,\"finishing\":89,\"playmaking\":55,\"perimeterDefense\":76,\"interiorDefense\":97,\"rebounding\":96,\"athleticism\":82,\"basketballIq\":93},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:76487\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":84,\"finishing\":92,\"playmaking\":75,\"perimeterDefense\":77,\"interiorDefense\":78,\"rebounding\":94,\"athleticism\":86,\"basketballIq\":86},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:76545\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":86,\"finishing\":88,\"playmaking\":69,\"perimeterDefense\":81,\"interiorDefense\":91,\"rebounding\":94,\"athleticism\":84,\"basketballIq\":88},\"positions\":[\"PF\",\"SF\"]},{\"sourcePlayerId\":\"nba:17\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":90,\"finishing\":87,\"playmaking\":79,\"perimeterDefense\":87,\"interiorDefense\":70,\"rebounding\":76,\"athleticism\":90,\"basketballIq\":90},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:1495\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":87,\"finishing\":85,\"playmaking\":62,\"perimeterDefense\":79,\"interiorDefense\":97,\"rebounding\":95,\"athleticism\":84,\"basketballIq\":91},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:76681\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":90,\"finishing\":91,\"playmaking\":86,\"perimeterDefense\":88,\"interiorDefense\":80,\"rebounding\":76,\"athleticism\":93,\"basketballIq\":95},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:121\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":86,\"finishing\":88,\"playmaking\":54,\"perimeterDefense\":65,\"interiorDefense\":94,\"rebounding\":94,\"athleticism\":74,\"basketballIq\":93},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:76750\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":89,\"finishing\":68,\"playmaking\":94,\"perimeterDefense\":94,\"interiorDefense\":63,\"rebounding\":54,\"athleticism\":89,\"basketballIq\":94},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:708\",\"peakOverall\":98,\"peakAttributes\":{\"shooting\":86,\"finishing\":92,\"playmaking\":74,\"perimeterDefense\":71,\"interiorDefense\":88,\"rebounding\":94,\"athleticism\":89,\"basketballIq\":92},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:76804\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":89,\"finishing\":89,\"playmaking\":76,\"perimeterDefense\":87,\"interiorDefense\":74,\"rebounding\":86,\"athleticism\":90,\"basketballIq\":89},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:76882\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":92,\"finishing\":62,\"playmaking\":87,\"perimeterDefense\":88,\"interiorDefense\":54,\"rebounding\":36,\"athleticism\":82,\"basketballIq\":94},\"positions\":[\"SG\",\"PG\"]},{\"sourcePlayerId\":\"nba:76970\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":93,\"finishing\":81,\"playmaking\":83,\"perimeterDefense\":97,\"interiorDefense\":78,\"rebounding\":77,\"athleticism\":86,\"basketballIq\":94},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:76979\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":80,\"finishing\":88,\"playmaking\":65,\"perimeterDefense\":77,\"interiorDefense\":95,\"rebounding\":98,\"athleticism\":83,\"basketballIq\":92},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:947\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":90,\"finishing\":67,\"playmaking\":92,\"perimeterDefense\":91,\"interiorDefense\":52,\"rebounding\":41,\"athleticism\":93,\"basketballIq\":89},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:77142\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":91,\"finishing\":86,\"playmaking\":97,\"perimeterDefense\":85,\"interiorDefense\":86,\"rebounding\":83,\"athleticism\":90,\"basketballIq\":96},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:77196\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":93,\"finishing\":73,\"playmaking\":81,\"perimeterDefense\":84,\"interiorDefense\":72,\"rebounding\":53,\"athleticism\":87,\"basketballIq\":93},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:893\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":92,\"finishing\":88,\"playmaking\":87,\"perimeterDefense\":96,\"interiorDefense\":77,\"rebounding\":59,\"athleticism\":91,\"basketballIq\":98},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:467\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":87,\"finishing\":67,\"playmaking\":96,\"perimeterDefense\":95,\"interiorDefense\":68,\"rebounding\":65,\"athleticism\":89,\"basketballIq\":96},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:77418\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":93,\"finishing\":87,\"playmaking\":65,\"perimeterDefense\":61,\"interiorDefense\":92,\"rebounding\":98,\"athleticism\":74,\"basketballIq\":91},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:252\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":90,\"finishing\":84,\"playmaking\":77,\"perimeterDefense\":73,\"interiorDefense\":93,\"rebounding\":96,\"athleticism\":87,\"basketballIq\":96},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:77449\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":75,\"finishing\":93,\"playmaking\":52,\"perimeterDefense\":76,\"interiorDefense\":96,\"rebounding\":98,\"athleticism\":83,\"basketballIq\":92},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:77459\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":95,\"finishing\":71,\"playmaking\":91,\"perimeterDefense\":81,\"interiorDefense\":54,\"rebounding\":58,\"athleticism\":81,\"basketballIq\":93},\"positions\":[\"SG\",\"PG\"]},{\"sourcePlayerId\":\"nba:77498\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":71,\"finishing\":95,\"playmaking\":68,\"perimeterDefense\":73,\"interiorDefense\":89,\"rebounding\":97,\"athleticism\":82,\"basketballIq\":83},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:1450\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":87,\"finishing\":85,\"playmaking\":56,\"perimeterDefense\":78,\"interiorDefense\":91,\"rebounding\":94,\"athleticism\":79,\"basketballIq\":94},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:600012\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":88,\"finishing\":90,\"playmaking\":52,\"perimeterDefense\":64,\"interiorDefense\":95,\"rebounding\":97,\"athleticism\":72,\"basketballIq\":88},\"positions\":[\"C\"]},{\"sourcePlayerId\":\"nba:600006\",\"peakOverall\":89,\"peakAttributes\":{\"shooting\":86,\"finishing\":62,\"playmaking\":86,\"perimeterDefense\":82,\"interiorDefense\":53,\"rebounding\":36,\"athleticism\":84,\"basketballIq\":90},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:959\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":95,\"finishing\":58,\"playmaking\":96,\"perimeterDefense\":86,\"interiorDefense\":48,\"rebounding\":60,\"athleticism\":83,\"basketballIq\":94},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:1717\",\"peakOverall\":98,\"peakAttributes\":{\"shooting\":97,\"finishing\":83,\"playmaking\":66,\"perimeterDefense\":63,\"interiorDefense\":85,\"rebounding\":91,\"athleticism\":75,\"basketballIq\":91},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:406\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":58,\"finishing\":93,\"playmaking\":61,\"perimeterDefense\":78,\"interiorDefense\":98,\"rebounding\":98,\"athleticism\":85,\"basketballIq\":93},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:165\",\"peakOverall\":99,\"peakAttributes\":{\"shooting\":86,\"finishing\":90,\"playmaking\":62,\"perimeterDefense\":75,\"interiorDefense\":97,\"rebounding\":97,\"athleticism\":73,\"basketballIq\":95},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:305\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":67,\"finishing\":86,\"playmaking\":43,\"perimeterDefense\":71,\"interiorDefense\":90,\"rebounding\":96,\"athleticism\":72,\"basketballIq\":86},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:101108\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":91,\"finishing\":65,\"playmaking\":96,\"perimeterDefense\":96,\"interiorDefense\":66,\"rebounding\":48,\"athleticism\":89,\"basketballIq\":96},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:56\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":83,\"finishing\":70,\"playmaking\":92,\"perimeterDefense\":97,\"interiorDefense\":66,\"rebounding\":46,\"athleticism\":87,\"basketballIq\":96},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:77847\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":95,\"finishing\":88,\"playmaking\":64,\"perimeterDefense\":67,\"interiorDefense\":84,\"rebounding\":97,\"athleticism\":78,\"basketballIq\":84},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:1718\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":93,\"finishing\":79,\"playmaking\":79,\"perimeterDefense\":86,\"interiorDefense\":72,\"rebounding\":73,\"athleticism\":83,\"basketballIq\":93},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:937\",\"peakOverall\":98,\"peakAttributes\":{\"shooting\":86,\"finishing\":84,\"playmaking\":84,\"perimeterDefense\":96,\"interiorDefense\":82,\"rebounding\":89,\"athleticism\":88,\"basketballIq\":94},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:77929\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":80,\"finishing\":91,\"playmaking\":52,\"perimeterDefense\":74,\"interiorDefense\":94,\"rebounding\":95,\"athleticism\":81,\"basketballIq\":86},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:600015\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":93,\"finishing\":76,\"playmaking\":95,\"perimeterDefense\":88,\"interiorDefense\":67,\"rebounding\":86,\"athleticism\":86,\"basketballIq\":97},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:764\",\"peakOverall\":96,\"peakAttributes\":{\"shooting\":86,\"finishing\":85,\"playmaking\":47,\"perimeterDefense\":74,\"interiorDefense\":94,\"rebounding\":87,\"athleticism\":75,\"basketballIq\":87},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:23\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":72,\"finishing\":71,\"playmaking\":55,\"perimeterDefense\":81,\"interiorDefense\":85,\"rebounding\":98,\"athleticism\":87,\"basketballIq\":88},\"positions\":[\"PF\",\"SF\"]},{\"sourcePlayerId\":\"nba:78049\",\"peakOverall\":98,\"peakAttributes\":null,\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:78076\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":90,\"finishing\":89,\"playmaking\":66,\"perimeterDefense\":76,\"interiorDefense\":85,\"rebounding\":96,\"athleticism\":79,\"basketballIq\":85},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:78126\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":94,\"finishing\":77,\"playmaking\":84,\"perimeterDefense\":88,\"interiorDefense\":66,\"rebounding\":80,\"athleticism\":84,\"basketballIq\":91},\"positions\":[\"SG\",\"PG\"]},{\"sourcePlayerId\":\"nba:304\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":92,\"finishing\":57,\"playmaking\":97,\"perimeterDefense\":97,\"interiorDefense\":62,\"rebounding\":42,\"athleticism\":91,\"basketballIq\":98},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:78318\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":88,\"finishing\":65,\"playmaking\":97,\"perimeterDefense\":84,\"interiorDefense\":55,\"rebounding\":42,\"athleticism\":88,\"basketballIq\":91},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:600001\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":67,\"finishing\":83,\"playmaking\":40,\"perimeterDefense\":70,\"interiorDefense\":90,\"rebounding\":96,\"athleticism\":84,\"basketballIq\":86},\"positions\":[\"C\"]},{\"sourcePlayerId\":\"nba:78392\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":80,\"finishing\":95,\"playmaking\":79,\"perimeterDefense\":78,\"interiorDefense\":89,\"rebounding\":97,\"athleticism\":87,\"basketballIq\":82},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:2548\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":89,\"finishing\":81,\"playmaking\":94,\"perimeterDefense\":91,\"interiorDefense\":74,\"rebounding\":59,\"athleticism\":91,\"basketballIq\":96},\"positions\":[\"SG\",\"PG\"]},{\"sourcePlayerId\":\"nba:78450\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":71,\"finishing\":87,\"playmaking\":72,\"perimeterDefense\":72,\"interiorDefense\":95,\"rebounding\":98,\"athleticism\":78,\"basketballIq\":94},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:78497\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":94,\"finishing\":68,\"playmaking\":94,\"perimeterDefense\":96,\"interiorDefense\":61,\"rebounding\":35,\"athleticism\":89,\"basketballIq\":96},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:201566\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":85,\"finishing\":76,\"playmaking\":94,\"perimeterDefense\":82,\"interiorDefense\":60,\"rebounding\":80,\"athleticism\":92,\"basketballIq\":92},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:78530\",\"peakOverall\":84,\"peakAttributes\":{\"shooting\":87,\"finishing\":61,\"playmaking\":90,\"perimeterDefense\":85,\"interiorDefense\":55,\"rebounding\":53,\"athleticism\":79,\"basketballIq\":83},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:1122\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":89,\"finishing\":91,\"playmaking\":74,\"perimeterDefense\":82,\"interiorDefense\":77,\"rebounding\":80,\"athleticism\":90,\"basketballIq\":88},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:1460\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":89,\"finishing\":93,\"playmaking\":75,\"perimeterDefense\":82,\"interiorDefense\":80,\"rebounding\":86,\"athleticism\":89,\"basketballIq\":89},\"positions\":[\"SF\",\"PF\"]},{\"sourcePlayerId\":\"nba:2225\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":92,\"finishing\":65,\"playmaking\":93,\"perimeterDefense\":83,\"interiorDefense\":57,\"rebounding\":41,\"athleticism\":86,\"basketballIq\":91},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:1938\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":91,\"finishing\":70,\"playmaking\":89,\"perimeterDefense\":83,\"interiorDefense\":60,\"rebounding\":59,\"athleticism\":78,\"basketballIq\":93},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:2547\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":87,\"finishing\":83,\"playmaking\":58,\"perimeterDefense\":76,\"interiorDefense\":80,\"rebounding\":93,\"athleticism\":79,\"basketballIq\":88},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:1713\",\"peakOverall\":97,\"peakAttributes\":{\"shooting\":92,\"finishing\":83,\"playmaking\":82,\"perimeterDefense\":78,\"interiorDefense\":68,\"rebounding\":63,\"athleticism\":89,\"basketballIq\":89},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:1503\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":93,\"finishing\":86,\"playmaking\":87,\"perimeterDefense\":80,\"interiorDefense\":67,\"rebounding\":51,\"athleticism\":86,\"basketballIq\":90},\"positions\":[\"SG\",\"SF\"]},{\"sourcePlayerId\":\"nba:2397\",\"peakOverall\":91,\"peakAttributes\":{\"shooting\":78,\"finishing\":76,\"playmaking\":48,\"perimeterDefense\":56,\"interiorDefense\":93,\"rebounding\":97,\"athleticism\":54,\"basketballIq\":84},\"positions\":[\"C\"]},{\"sourcePlayerId\":\"nba:1112\",\"peakOverall\":89,\"peakAttributes\":{\"shooting\":50,\"finishing\":62,\"playmaking\":45,\"perimeterDefense\":79,\"interiorDefense\":97,\"rebounding\":85,\"athleticism\":80,\"basketballIq\":85},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:87\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":57,\"finishing\":63,\"playmaking\":36,\"perimeterDefense\":76,\"interiorDefense\":97,\"rebounding\":95,\"athleticism\":76,\"basketballIq\":83},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:255\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":86,\"finishing\":84,\"playmaking\":86,\"perimeterDefense\":85,\"interiorDefense\":57,\"rebounding\":70,\"athleticism\":90,\"basketballIq\":91},\"positions\":[\"SF\",\"SG\"]},{\"sourcePlayerId\":\"nba:2200\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":86,\"finishing\":86,\"playmaking\":62,\"perimeterDefense\":60,\"interiorDefense\":90,\"rebounding\":87,\"athleticism\":69,\"basketballIq\":87},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:1497\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":90,\"finishing\":59,\"playmaking\":91,\"perimeterDefense\":88,\"interiorDefense\":63,\"rebounding\":44,\"athleticism\":88,\"basketballIq\":93},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:185\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":82,\"finishing\":89,\"playmaking\":77,\"perimeterDefense\":67,\"interiorDefense\":82,\"rebounding\":92,\"athleticism\":79,\"basketballIq\":82},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:297\",\"peakOverall\":94,\"peakAttributes\":{\"shooting\":80,\"finishing\":88,\"playmaking\":42,\"perimeterDefense\":78,\"interiorDefense\":97,\"rebounding\":95,\"athleticism\":81,\"basketballIq\":90},\"positions\":[\"C\",\"PF\"]},{\"sourcePlayerId\":\"nba:431\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":74,\"finishing\":86,\"playmaking\":50,\"perimeterDefense\":68,\"interiorDefense\":82,\"rebounding\":87,\"athleticism\":87,\"basketballIq\":78},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:2405\",\"peakOverall\":92,\"peakAttributes\":{\"shooting\":88,\"finishing\":89,\"playmaking\":54,\"perimeterDefense\":56,\"interiorDefense\":81,\"rebounding\":89,\"athleticism\":77,\"basketballIq\":78},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:896\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":89,\"finishing\":59,\"playmaking\":92,\"perimeterDefense\":91,\"interiorDefense\":54,\"rebounding\":44,\"athleticism\":89,\"basketballIq\":91},\"positions\":[\"PG\",\"SG\"]},{\"sourcePlayerId\":\"nba:201565\",\"peakOverall\":95,\"peakAttributes\":{\"shooting\":88,\"finishing\":75,\"playmaking\":94,\"perimeterDefense\":78,\"interiorDefense\":57,\"rebounding\":53,\"athleticism\":91,\"basketballIq\":87},\"positions\":[\"PG\"]},{\"sourcePlayerId\":\"nba:201933\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":79,\"finishing\":88,\"playmaking\":74,\"perimeterDefense\":60,\"interiorDefense\":70,\"rebounding\":86,\"athleticism\":82,\"basketballIq\":77},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:200746\",\"peakOverall\":89,\"peakAttributes\":{\"shooting\":91,\"finishing\":83,\"playmaking\":48,\"perimeterDefense\":56,\"interiorDefense\":77,\"rebounding\":89,\"athleticism\":62,\"basketballIq\":83},\"positions\":[\"PF\",\"C\"]},{\"sourcePlayerId\":\"nba:201188\",\"peakOverall\":93,\"peakAttributes\":{\"shooting\":91,\"finishing\":85,\"playmaking\":60,\"perimeterDefense\":71,\"interiorDefense\":94,\"rebounding\":86,\"athleticism\":68,\"basketballIq\":92},\"positions\":[\"C\"]},{\"sourcePlayerId\":\"nba:200765\",\"peakOverall\":90,\"peakAttributes\":{\"shooting\":75,\"finishing\":62,\"playmaking\":95,\"perimeterDefense\":93,\"interiorDefense\":53,\"rebounding\":51,\"athleticism\":83,\"basketballIq\":90},\"positions\":[\"PG\"]}]}");
	d["modernHistoricalStarRatings"] = JSON.parse("{\"players\":[{\"sourcePlayerId\":\"nba:358\",\"nbaDebutSeason\":\"1993-94\",\"positions\":[\"PG\",\"SG\"],\"peakAttributes\":{\"shooting\":91,\"finishing\":82,\"playmaking\":93,\"perimeterDefense\":86,\"interiorDefense\":67,\"rebounding\":66,\"athleticism\":87,\"basketballIq\":94},\"heightCm\":201,\"weightKg\":88,\"durability\":82,\"gameVersion\":\"2K27\",\"team\":\"All-Time Orlando Magic\"},{\"sourcePlayerId\":\"nba:1883\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"PG\",\"SG\"],\"peakAttributes\":{\"shooting\":84,\"finishing\":71,\"playmaking\":83,\"perimeterDefense\":82,\"interiorDefense\":60,\"rebounding\":57,\"athleticism\":85,\"basketballIq\":86},\"heightCm\":191,\"weightKg\":88,\"durability\":88,\"gameVersion\":\"2K27\",\"team\":\"All-Time Houston Rockets\"},{\"sourcePlayerId\":\"nba:950\",\"nbaDebutSeason\":\"1996-97\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":82,\"finishing\":64,\"playmaking\":89,\"perimeterDefense\":67,\"interiorDefense\":53,\"rebounding\":43,\"athleticism\":85,\"basketballIq\":77},\"heightCm\":191,\"weightKg\":86,\"durability\":78,\"gameVersion\":\"2K27\",\"team\":\"All-Time Minnesota Timberwolves\"},{\"sourcePlayerId\":\"nba:275\",\"nbaDebutSeason\":\"1993-94\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":94,\"finishing\":66,\"playmaking\":78,\"perimeterDefense\":77,\"interiorDefense\":67,\"rebounding\":61,\"athleticism\":80,\"basketballIq\":86},\"heightCm\":198,\"weightKg\":90,\"durability\":93,\"gameVersion\":\"2K27\",\"team\":\"All-Time New York Knicks\"},{\"sourcePlayerId\":\"nba:978\",\"nbaDebutSeason\":\"1998-99\",\"positions\":[\"SF\"],\"peakAttributes\":{\"shooting\":93,\"finishing\":64,\"playmaking\":73,\"perimeterDefense\":71,\"interiorDefense\":58,\"rebounding\":57,\"athleticism\":78,\"basketballIq\":84},\"heightCm\":206,\"weightKg\":99,\"durability\":94,\"gameVersion\":\"2K27\",\"team\":\"All-Time Sacramento Kings\"},{\"sourcePlayerId\":\"nba:2240\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"PG\",\"SG\"],\"peakAttributes\":{\"shooting\":91,\"finishing\":78,\"playmaking\":89,\"perimeterDefense\":77,\"interiorDefense\":66,\"rebounding\":59,\"athleticism\":92,\"basketballIq\":86},\"heightCm\":191,\"weightKg\":86,\"durability\":95,\"gameVersion\":\"2K27\",\"team\":\"All-Time Washington Wizards\"},{\"sourcePlayerId\":\"nba:2207\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"SF\",\"SG\"],\"peakAttributes\":{\"shooting\":92,\"finishing\":75,\"playmaking\":82,\"perimeterDefense\":72,\"interiorDefense\":58,\"rebounding\":47,\"athleticism\":80,\"basketballIq\":83},\"heightCm\":201,\"weightKg\":108,\"durability\":89,\"gameVersion\":\"2K27\",\"team\":\"All-Time Atlanta Hawks\"},{\"sourcePlayerId\":\"nba:2216\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"PF\",\"C\"],\"peakAttributes\":{\"shooting\":87,\"finishing\":85,\"playmaking\":46,\"perimeterDefense\":56,\"interiorDefense\":67,\"rebounding\":91,\"athleticism\":70,\"basketballIq\":77},\"heightCm\":206,\"weightKg\":117,\"durability\":77,\"gameVersion\":\"2K27\",\"team\":\"All-Time Memphis Grizzlies\"},{\"sourcePlayerId\":\"nba:101114\",\"nbaDebutSeason\":\"2005-06\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":89,\"finishing\":66,\"playmaking\":94,\"perimeterDefense\":74,\"interiorDefense\":61,\"rebounding\":41,\"athleticism\":80,\"basketballIq\":85},\"heightCm\":191,\"weightKg\":94,\"durability\":82,\"gameVersion\":\"2K27\",\"team\":\"All-Time Utah Jazz\"},{\"sourcePlayerId\":\"nba:1884\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"PG\",\"SG\"],\"peakAttributes\":{\"shooting\":86,\"finishing\":68,\"playmaking\":90,\"perimeterDefense\":89,\"interiorDefense\":51,\"rebounding\":60,\"athleticism\":86,\"basketballIq\":90},\"heightCm\":191,\"weightKg\":88,\"durability\":98,\"gameVersion\":\"2K27\",\"team\":\"All-Time New Orleans Pelicans\"},{\"sourcePlayerId\":\"nba:1891\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"PG\",\"SG\"],\"peakAttributes\":{\"shooting\":94,\"finishing\":63,\"playmaking\":83,\"perimeterDefense\":64,\"interiorDefense\":44,\"rebounding\":36,\"athleticism\":74,\"basketballIq\":76},\"heightCm\":188,\"weightKg\":81,\"durability\":77,\"gameVersion\":\"2K27\",\"team\":\"All-Time Dallas Mavericks\"},{\"sourcePlayerId\":\"nba:2037\",\"nbaDebutSeason\":\"2000-01\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":87,\"finishing\":63,\"playmaking\":77,\"perimeterDefense\":60,\"interiorDefense\":45,\"rebounding\":36,\"athleticism\":65,\"basketballIq\":69},\"heightCm\":196,\"weightKg\":90,\"durability\":85,\"gameVersion\":\"2K27\",\"team\":\"2013-14 Los Angeles Clippers\"},{\"sourcePlayerId\":\"nba:2736\",\"nbaDebutSeason\":\"2004-05\",\"positions\":[\"SF\",\"PF\"],\"peakAttributes\":{\"shooting\":84,\"finishing\":74,\"playmaking\":59,\"perimeterDefense\":84,\"interiorDefense\":73,\"rebounding\":59,\"athleticism\":83,\"basketballIq\":82},\"heightCm\":206,\"weightKg\":99,\"durability\":89,\"gameVersion\":\"2K27\",\"team\":\"2010-11 Chicago Bulls\"},{\"sourcePlayerId\":\"nba:2561\",\"nbaDebutSeason\":\"2003-04\",\"positions\":[\"PF\",\"C\"],\"peakAttributes\":{\"shooting\":83,\"finishing\":78,\"playmaking\":54,\"perimeterDefense\":81,\"interiorDefense\":86,\"rebounding\":85,\"athleticism\":74,\"basketballIq\":87},\"heightCm\":206,\"weightKg\":113,\"durability\":80,\"gameVersion\":\"2K27\",\"team\":\"All-Time New Orleans Pelicans\"},{\"sourcePlayerId\":\"nba:2744\",\"nbaDebutSeason\":\"2004-05\",\"positions\":[\"C\"],\"peakAttributes\":{\"shooting\":72,\"finishing\":83,\"playmaking\":47,\"perimeterDefense\":73,\"interiorDefense\":82,\"rebounding\":91,\"athleticism\":70,\"basketballIq\":81},\"heightCm\":208,\"weightKg\":130,\"durability\":81,\"gameVersion\":\"2K27\",\"team\":\"All-Time Minnesota Timberwolves\"},{\"sourcePlayerId\":\"nba:2045\",\"nbaDebutSeason\":\"2000-01\",\"positions\":[\"SF\",\"PF\"],\"peakAttributes\":{\"shooting\":84,\"finishing\":75,\"playmaking\":77,\"perimeterDefense\":68,\"interiorDefense\":64,\"rebounding\":72,\"athleticism\":77,\"basketballIq\":74},\"heightCm\":208,\"weightKg\":99,\"durability\":82,\"gameVersion\":\"2K27\",\"team\":\"All-Time Orlando Magic\"},{\"sourcePlayerId\":\"nba:2590\",\"nbaDebutSeason\":\"2003-04\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":81,\"finishing\":54,\"playmaking\":80,\"perimeterDefense\":67,\"interiorDefense\":48,\"rebounding\":45,\"athleticism\":72,\"basketballIq\":77},\"heightCm\":185,\"weightKg\":89,\"durability\":81,\"gameVersion\":\"2K27\",\"team\":\"2015-16 Cleveland Cavaliers\"},{\"sourcePlayerId\":\"nba:2749\",\"nbaDebutSeason\":\"2004-05\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":90,\"finishing\":54,\"playmaking\":85,\"perimeterDefense\":74,\"interiorDefense\":52,\"rebounding\":45,\"athleticism\":79,\"basketballIq\":87},\"heightCm\":183,\"weightKg\":86,\"durability\":80,\"gameVersion\":\"2K27\",\"team\":\"All-Time Orlando Magic\"},{\"sourcePlayerId\":\"nba:101145\",\"nbaDebutSeason\":\"2005-06\",\"positions\":[\"SG\",\"PG\"],\"peakAttributes\":{\"shooting\":80,\"finishing\":68,\"playmaking\":82,\"perimeterDefense\":65,\"interiorDefense\":48,\"rebounding\":42,\"athleticism\":74,\"basketballIq\":73},\"heightCm\":191,\"weightKg\":83,\"durability\":78,\"gameVersion\":\"2K27\",\"team\":\"2006-07 Golden State Warriors\"},{\"sourcePlayerId\":\"nba:1889\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":74,\"finishing\":65,\"playmaking\":87,\"perimeterDefense\":83,\"interiorDefense\":47,\"rebounding\":52,\"athleticism\":72,\"basketballIq\":82},\"heightCm\":193,\"weightKg\":81,\"durability\":87,\"gameVersion\":\"2K27\",\"team\":\"2009-10 Portland Trail Blazers\"},{\"sourcePlayerId\":\"nba:2755\",\"nbaDebutSeason\":\"2004-05\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":90,\"finishing\":67,\"playmaking\":81,\"perimeterDefense\":70,\"interiorDefense\":42,\"rebounding\":59,\"athleticism\":67,\"basketballIq\":81},\"heightCm\":201,\"weightKg\":83,\"durability\":79,\"gameVersion\":\"2K27\",\"team\":\"All-Time Sacramento Kings\"},{\"sourcePlayerId\":\"nba:1710\",\"nbaDebutSeason\":\"1998-99\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":90,\"finishing\":63,\"playmaking\":89,\"perimeterDefense\":76,\"interiorDefense\":48,\"rebounding\":45,\"athleticism\":73,\"basketballIq\":85},\"heightCm\":185,\"weightKg\":86,\"durability\":84,\"gameVersion\":\"2K27\",\"team\":\"All-Time Sacramento Kings\"},{\"sourcePlayerId\":\"nba:202689\",\"nbaDebutSeason\":\"2011-12\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":90,\"finishing\":55,\"playmaking\":89,\"perimeterDefense\":68,\"interiorDefense\":49,\"rebounding\":47,\"athleticism\":80,\"basketballIq\":83},\"heightCm\":185,\"weightKg\":83,\"durability\":86,\"gameVersion\":\"2K27\",\"team\":\"All-Time Charlotte Hornets\"},{\"sourcePlayerId\":\"nba:101122\",\"nbaDebutSeason\":\"2005-06\",\"positions\":[\"SF\",\"PF\"],\"peakAttributes\":{\"shooting\":87,\"finishing\":74,\"playmaking\":78,\"perimeterDefense\":72,\"interiorDefense\":63,\"rebounding\":70,\"athleticism\":84,\"basketballIq\":81},\"heightCm\":206,\"weightKg\":103,\"durability\":75,\"gameVersion\":\"2K27\",\"team\":\"All-Time Indiana Pacers\"},{\"sourcePlayerId\":\"nba:202322\",\"nbaDebutSeason\":\"2010-11\",\"positions\":[\"PG\"],\"peakAttributes\":{\"shooting\":82,\"finishing\":67,\"playmaking\":91,\"perimeterDefense\":85,\"interiorDefense\":58,\"rebounding\":46,\"athleticism\":88,\"basketballIq\":91},\"heightCm\":193,\"weightKg\":88,\"durability\":83,\"gameVersion\":\"2K27\",\"team\":\"All-Time Washington Wizards\"},{\"sourcePlayerId\":\"nba:202330\",\"nbaDebutSeason\":\"2010-11\",\"positions\":[\"SF\"],\"peakAttributes\":{\"shooting\":87,\"finishing\":72,\"playmaking\":76,\"perimeterDefense\":76,\"interiorDefense\":61,\"rebounding\":72,\"athleticism\":79,\"basketballIq\":85},\"heightCm\":201,\"weightKg\":102,\"durability\":78,\"gameVersion\":\"2K27\",\"team\":\"All-Time Utah Jazz\"},{\"sourcePlayerId\":\"nba:200794\",\"nbaDebutSeason\":\"2006-07\",\"positions\":[\"PF\",\"SF\"],\"peakAttributes\":{\"shooting\":81,\"finishing\":81,\"playmaking\":65,\"perimeterDefense\":75,\"interiorDefense\":85,\"rebounding\":67,\"athleticism\":75,\"basketballIq\":88},\"heightCm\":203,\"weightKg\":111,\"durability\":91,\"gameVersion\":\"2K27\",\"team\":\"All-Time Atlanta Hawks\"},{\"sourcePlayerId\":\"nba:201149\",\"nbaDebutSeason\":\"2007-08\",\"positions\":[\"C\"],\"peakAttributes\":{\"shooting\":55,\"finishing\":64,\"playmaking\":50,\"perimeterDefense\":71,\"interiorDefense\":92,\"rebounding\":93,\"athleticism\":76,\"basketballIq\":81},\"heightCm\":211,\"weightKg\":104,\"durability\":76,\"gameVersion\":\"2K27\",\"team\":\"All-Time Chicago Bulls\"},{\"sourcePlayerId\":\"nba:201579\",\"nbaDebutSeason\":\"2008-09\",\"positions\":[\"C\"],\"peakAttributes\":{\"shooting\":72,\"finishing\":72,\"playmaking\":39,\"perimeterDefense\":56,\"interiorDefense\":92,\"rebounding\":79,\"athleticism\":54,\"basketballIq\":83},\"heightCm\":218,\"weightKg\":126,\"durability\":80,\"gameVersion\":\"2K27\",\"team\":\"All-Time Indiana Pacers\"},{\"sourcePlayerId\":\"nba:2210\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"SF\",\"SG\"],\"peakAttributes\":{\"shooting\":88,\"finishing\":76,\"playmaking\":71,\"perimeterDefense\":72,\"interiorDefense\":66,\"rebounding\":47,\"athleticism\":83,\"basketballIq\":81},\"heightCm\":201,\"weightKg\":104,\"durability\":78,\"gameVersion\":\"2K27\",\"team\":\"All-Time Brooklyn Nets\"},{\"sourcePlayerId\":\"nba:2754\",\"nbaDebutSeason\":\"2004-05\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":68,\"finishing\":68,\"playmaking\":60,\"perimeterDefense\":95,\"interiorDefense\":71,\"rebounding\":63,\"athleticism\":85,\"basketballIq\":79},\"heightCm\":193,\"weightKg\":96,\"durability\":73,\"gameVersion\":\"2K27\",\"team\":\"All-Time Memphis Grizzlies\"},{\"sourcePlayerId\":\"nba:2203\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"SF\",\"SG\"],\"peakAttributes\":{\"shooting\":84,\"finishing\":68,\"playmaking\":68,\"perimeterDefense\":89,\"interiorDefense\":73,\"rebounding\":56,\"athleticism\":81,\"basketballIq\":86},\"heightCm\":203,\"weightKg\":99,\"durability\":77,\"gameVersion\":\"2K27\",\"team\":\"All-Time Memphis Grizzlies\"},{\"sourcePlayerId\":\"nba:2202\",\"nbaDebutSeason\":\"2001-02\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":89,\"finishing\":85,\"playmaking\":72,\"perimeterDefense\":74,\"interiorDefense\":66,\"rebounding\":64,\"athleticism\":85,\"basketballIq\":80},\"heightCm\":198,\"weightKg\":101,\"durability\":70,\"gameVersion\":\"2K27\",\"team\":\"All-Time Golden State Warriors\"},{\"sourcePlayerId\":\"nba:1888\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":91,\"finishing\":68,\"playmaking\":76,\"perimeterDefense\":84,\"interiorDefense\":63,\"rebounding\":44,\"athleticism\":76,\"basketballIq\":89},\"heightCm\":198,\"weightKg\":83,\"durability\":70,\"gameVersion\":\"2K27\",\"team\":\"All-Time Detroit Pistons\"},{\"sourcePlayerId\":\"nba:1740\",\"nbaDebutSeason\":\"1998-99\",\"positions\":[\"PF\",\"SF\"],\"peakAttributes\":{\"shooting\":93,\"finishing\":79,\"playmaking\":75,\"perimeterDefense\":67,\"interiorDefense\":66,\"rebounding\":55,\"athleticism\":76,\"basketballIq\":84},\"heightCm\":208,\"weightKg\":97,\"durability\":80,\"gameVersion\":\"2K27\",\"team\":\"All-Time Oklahoma City Thunder\"},{\"sourcePlayerId\":\"nba:1890\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"SF\",\"PF\"],\"peakAttributes\":{\"shooting\":87,\"finishing\":85,\"playmaking\":63,\"perimeterDefense\":77,\"interiorDefense\":76,\"rebounding\":89,\"athleticism\":83,\"basketballIq\":84},\"heightCm\":201,\"weightKg\":99,\"durability\":85,\"gameVersion\":\"2K27\",\"team\":\"All-Time Phoenix Suns\"},{\"sourcePlayerId\":\"nba:1885\",\"nbaDebutSeason\":\"1999-00\",\"positions\":[\"C\",\"SF\"],\"peakAttributes\":{\"shooting\":78,\"finishing\":66,\"playmaking\":68,\"perimeterDefense\":68,\"interiorDefense\":76,\"rebounding\":71,\"athleticism\":77,\"basketballIq\":76},\"heightCm\":208,\"weightKg\":104,\"durability\":93,\"gameVersion\":\"2K27\",\"team\":\"All-Time Los Angeles Clippers\"},{\"sourcePlayerId\":\"nba:2564\",\"nbaDebutSeason\":\"2003-04\",\"positions\":[\"PF\",\"C\"],\"peakAttributes\":{\"shooting\":77,\"finishing\":67,\"playmaking\":69,\"perimeterDefense\":56,\"interiorDefense\":55,\"rebounding\":63,\"athleticism\":67,\"basketballIq\":70},\"heightCm\":203,\"weightKg\":113,\"durability\":81,\"gameVersion\":\"2K27\",\"team\":\"2013-14 San Antonio Spurs\"},{\"sourcePlayerId\":\"nba:2034\",\"nbaDebutSeason\":\"2000-01\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":89,\"finishing\":57,\"playmaking\":73,\"perimeterDefense\":72,\"interiorDefense\":60,\"rebounding\":58,\"athleticism\":75,\"basketballIq\":82},\"heightCm\":203,\"weightKg\":98,\"durability\":82,\"gameVersion\":\"2K27\",\"team\":\"All-Time Memphis Grizzlies\"},{\"sourcePlayerId\":\"nba:2594\",\"nbaDebutSeason\":\"2003-04\",\"positions\":[\"SG\",\"SF\"],\"peakAttributes\":{\"shooting\":86,\"finishing\":47,\"playmaking\":70,\"perimeterDefense\":56,\"interiorDefense\":49,\"rebounding\":43,\"athleticism\":63,\"basketballIq\":72},\"heightCm\":201,\"weightKg\":95,\"durability\":79,\"gameVersion\":\"2K27\",\"team\":\"2010-11 Chicago Bulls\"},{\"sourcePlayerId\":\"nba:2449\",\"nbaDebutSeason\":\"2007-08\",\"positions\":[\"PF\",\"C\"],\"peakAttributes\":{\"shooting\":78,\"finishing\":69,\"playmaking\":44,\"perimeterDefense\":48,\"interiorDefense\":63,\"rebounding\":77,\"athleticism\":58,\"basketballIq\":67},\"heightCm\":206,\"weightKg\":108,\"durability\":86,\"gameVersion\":\"2K27\",\"team\":\"2007-08 Houston Rockets\"},{\"sourcePlayerId\":\"nba:200755\",\"nbaDebutSeason\":\"2006-07\",\"positions\":[\"SG\"],\"peakAttributes\":{\"shooting\":95,\"finishing\":54,\"playmaking\":73,\"perimeterDefense\":75,\"interiorDefense\":48,\"rebounding\":44,\"athleticism\":72,\"basketballIq\":85},\"heightCm\":193,\"weightKg\":86,\"durability\":81,\"gameVersion\":\"2K27\",\"team\":\"All-Time Los Angeles Clippers\"},{\"sourcePlayerId\":\"nba:101112\",\"nbaDebutSeason\":\"2005-06\",\"positions\":[\"C\"],\"peakAttributes\":{\"shooting\":76,\"finishing\":67,\"playmaking\":40,\"perimeterDefense\":48,\"interiorDefense\":62,\"rebounding\":54,\"athleticism\":58,\"basketballIq\":64},\"heightCm\":213,\"weightKg\":115,\"durability\":78,\"gameVersion\":\"2K27\",\"team\":\"2015-16 Cleveland Cavaliers\"},{\"sourcePlayerId\":\"nba:2617\",\"nbaDebutSeason\":\"2003-04\",\"positions\":[\"PF\",\"C\"],\"peakAttributes\":{\"shooting\":67,\"finishing\":77,\"playmaking\":43,\"perimeterDefense\":53,\"interiorDefense\":72,\"rebounding\":88,\"athleticism\":64,\"basketballIq\":81},\"heightCm\":203,\"weightKg\":104,\"durability\":76,\"gameVersion\":\"2K27\",\"team\":\"All-Time Miami Heat\"}]}");
	d["playerDrafts"] = JSON.parse("{\"players\":{\"2544\":{\"status\":\"DRAFTED\",\"year\":2003,\"round\":1,\"pickNumber\":1},\"201142\":{\"status\":\"DRAFTED\",\"year\":2007,\"round\":1,\"pickNumber\":2},\"201143\":{\"status\":\"DRAFTED\",\"year\":2007,\"round\":1,\"pickNumber\":3},\"201144\":{\"status\":\"DRAFTED\",\"year\":2007,\"round\":1,\"pickNumber\":4},\"201145\":{\"status\":\"DRAFTED\",\"year\":2007,\"round\":1,\"pickNumber\":5},\"201567\":{\"status\":\"DRAFTED\",\"year\":2008,\"round\":1,\"pickNumber\":5},\"201572\":{\"status\":\"DRAFTED\",\"year\":2008,\"round\":1,\"pickNumber\":10},\"201599\":{\"status\":\"DRAFTED\",\"year\":2008,\"round\":2,\"pickNumber\":35},\"201935\":{\"status\":\"DRAFTED\",\"year\":2009,\"round\":1,\"pickNumber\":3},\"201939\":{\"status\":\"DRAFTED\",\"year\":2009,\"round\":1,\"pickNumber\":7},\"201942\":{\"status\":\"DRAFTED\",\"year\":2009,\"round\":1,\"pickNumber\":9},\"201949\":{\"status\":\"DRAFTED\",\"year\":2009,\"round\":1,\"pickNumber\":16},\"201950\":{\"status\":\"DRAFTED\",\"year\":2009,\"round\":1,\"pickNumber\":17},\"202066\":{\"status\":\"UNDRAFTED\"},\"202331\":{\"status\":\"DRAFTED\",\"year\":2010,\"round\":1,\"pickNumber\":10},\"202681\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":1},\"202685\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":5},\"202687\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":7},\"202691\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":11},\"202695\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":15},\"202696\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":16},\"202699\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":19},\"202710\":{\"status\":\"DRAFTED\",\"year\":2011,\"round\":1,\"pickNumber\":30},\"203076\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":1,\"pickNumber\":1},\"203078\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":1,\"pickNumber\":3},\"203081\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":1,\"pickNumber\":6},\"203083\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":1,\"pickNumber\":9},\"203084\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":1,\"pickNumber\":7},\"203110\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":2,\"pickNumber\":35},\"203114\":{\"status\":\"DRAFTED\",\"year\":2012,\"round\":2,\"pickNumber\":39},\"203468\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":10},\"203471\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":17},\"203482\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":13},\"203484\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":8},\"203486\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":22},\"203497\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":27},\"203500\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":12},\"203501\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":24},\"203507\":{\"status\":\"DRAFTED\",\"year\":2013,\"round\":1,\"pickNumber\":15},\"203552\":{\"status\":\"UNDRAFTED\"},\"203648\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":2,\"pickNumber\":51},\"203897\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":13},\"203901\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":10},\"203903\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":2,\"pickNumber\":46},\"203914\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":19},\"203924\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":2,\"pickNumber\":39},\"203926\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":11},\"203932\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":4},\"203935\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":6},\"203937\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":30},\"203939\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":2,\"pickNumber\":45},\"203944\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":7},\"203952\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":1},\"203954\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":3},\"203991\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":25},\"203992\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":27},\"203994\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":1,\"pickNumber\":16},\"203999\":{\"status\":\"DRAFTED\",\"year\":2014,\"round\":2,\"pickNumber\":41},\"204001\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":4},\"204060\":{\"status\":\"UNDRAFTED\"},\"204456\":{\"status\":\"UNDRAFTED\",\"year\":2015},\"1626145\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":24},\"1626156\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":2},\"1626157\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":1},\"1626162\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":15},\"1626164\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":13},\"1626167\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":11},\"1626168\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":12},\"1626171\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":22},\"1626172\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":30},\"1626181\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":2,\"pickNumber\":46},\"1626192\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":2,\"pickNumber\":41},\"1626204\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":27},\"1626209\":{\"status\":\"DRAFTED\",\"year\":2015,\"round\":1,\"pickNumber\":5},\"1626220\":{\"status\":\"UNDRAFTED\"},\"1627732\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":1},\"1627734\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":11},\"1627739\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":5},\"1627741\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":6},\"1627742\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":2},\"1627747\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":20},\"1627749\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":29},\"1627750\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":7},\"1627751\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":9},\"1627752\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":12},\"1627759\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":3},\"1627777\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":2,\"pickNumber\":50},\"1627780\":{\"status\":\"UNDRAFTED\"},\"1627783\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":1,\"pickNumber\":27},\"1627826\":{\"status\":\"DRAFTED\",\"year\":2016,\"round\":2,\"pickNumber\":32},\"1627827\":{\"status\":\"UNDRAFTED\"},\"1627832\":{\"status\":\"UNDRAFTED\"},\"1627884\":{\"status\":\"UNDRAFTED\"},\"1627936\":{\"status\":\"UNDRAFTED\"},\"1628368\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":5},\"1628369\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":3},\"1628370\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":11},\"1628371\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":6},\"1628374\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":7},\"1628378\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":13},\"1628379\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":12},\"1628380\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":10},\"1628381\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":19},\"1628384\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":23},\"1628386\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":22},\"1628389\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":14},\"1628392\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":2,\"pickNumber\":43},\"1628396\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":28},\"1628398\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":27},\"1628401\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":29},\"1628404\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":1,\"pickNumber\":30},\"1628415\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":2,\"pickNumber\":45},\"1628418\":{\"status\":\"DRAFTED\",\"year\":2017,\"round\":2,\"pickNumber\":42},\"1628436\":{\"status\":\"UNDRAFTED\"},\"1628467\":{\"status\":\"UNDRAFTED\"},\"1628960\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":21},\"1628963\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":2},\"1628964\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":6},\"1628969\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":10},\"1628970\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":12},\"1628971\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":42},\"1628973\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":33},\"1628975\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":32},\"1628976\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":7},\"1628978\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":17},\"1628983\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":11},\"1628988\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":23},\"1628989\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":19},\"1628991\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":4},\"1628997\":{\"status\":\"UNDRAFTED\"},\"1629001\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":46},\"1629004\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":47},\"1629006\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":20},\"1629008\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":14},\"1629011\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":36},\"1629012\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":8},\"1629013\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":26},\"1629014\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":24},\"1629018\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":37},\"1629020\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":2,\"pickNumber\":41},\"1629021\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":25},\"1629022\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":18},\"1629023\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":12},\"1629026\":{\"status\":\"UNDRAFTED\"},\"1629027\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":5},\"1629028\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":1},\"1629029\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":3},\"1629048\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":18},\"1629057\":{\"status\":\"DRAFTED\",\"year\":2018,\"round\":1,\"pickNumber\":27},\"1629060\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":9},\"1629111\":{\"status\":\"UNDRAFTED\"},\"1629130\":{\"status\":\"UNDRAFTED\"},\"1629162\":{\"status\":\"UNDRAFTED\"},\"1629216\":{\"status\":\"UNDRAFTED\"},\"1629234\":{\"status\":\"UNDRAFTED\"},\"1629312\":{\"status\":\"UNDRAFTED\",\"year\":2018},\"1629599\":{\"status\":\"UNDRAFTED\"},\"1629605\":{\"status\":\"UNDRAFTED\"},\"1629611\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":2,\"pickNumber\":48},\"1629614\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":31},\"1629618\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":32},\"1629622\":{\"status\":\"UNDRAFTED\"},\"1629627\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":1},\"1629628\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":3},\"1629630\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":2},\"1629631\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":4},\"1629632\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":7},\"1629636\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":5},\"1629637\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":8},\"1629638\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":17},\"1629639\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":13},\"1629640\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":29},\"1629645\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":30},\"1629646\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":53},\"1629651\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":2,\"pickNumber\":31},\"1629652\":{\"status\":\"UNDRAFTED\"},\"1629655\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":2,\"pickNumber\":38},\"1629656\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":25},\"1629660\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":24},\"1629661\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":11},\"1629673\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":28},\"1629674\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":39},\"1629675\":{\"status\":\"UNDRAFTED\"},\"1629680\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":20},\"1629684\":{\"status\":\"DRAFTED\",\"year\":2019,\"round\":1,\"pickNumber\":22},\"1629723\":{\"status\":\"UNDRAFTED\"},\"1629731\":{\"status\":\"UNDRAFTED\"},\"1629750\":{\"status\":\"UNDRAFTED\"},\"1630162\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":1},\"1630163\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":3},\"1630164\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":2},\"1630165\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":7},\"1630166\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":9},\"1630167\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":8},\"1630168\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":6},\"1630169\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":12},\"1630170\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":11},\"1630171\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":5},\"1630172\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":4},\"1630173\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":20},\"1630174\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":14},\"1630178\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":21},\"1630180\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":19},\"1630182\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":18},\"1630183\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":28},\"1630188\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":10},\"1630191\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":16},\"1630192\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":22},\"1630193\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":25},\"1630194\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":58},\"1630198\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":49},\"1630200\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":41},\"1630202\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":26},\"1630208\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":42},\"1630214\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":35},\"1630217\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":1,\"pickNumber\":30},\"1630224\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":2},\"1630228\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":7},\"1630230\":{\"status\":\"UNDRAFTED\"},\"1630241\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":60},\"1630245\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":38},\"1630249\":{\"status\":\"DRAFTED\",\"year\":2020,\"round\":2,\"pickNumber\":37},\"1630256\":{\"status\":\"UNDRAFTED\"},\"1630264\":{\"status\":\"UNDRAFTED\"},\"1630311\":{\"status\":\"UNDRAFTED\"},\"1630314\":{\"status\":\"UNDRAFTED\"},\"1630322\":{\"status\":\"UNDRAFTED\"},\"1630529\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":35},\"1630530\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":17},\"1630532\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":8},\"1630533\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":10},\"1630534\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":14},\"1630536\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":48},\"1630538\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":26},\"1630540\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":36},\"1630541\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":14},\"1630543\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":22},\"1630544\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":18},\"1630545\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":27},\"1630549\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":29},\"1630551\":{\"status\":\"UNDRAFTED\"},\"1630552\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":20},\"1630557\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":15},\"1630558\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":9},\"1630559\":{\"status\":\"UNDRAFTED\"},\"1630567\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":4},\"1630568\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":52},\"1630570\":{\"status\":\"UNDRAFTED\"},\"1630572\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":54},\"1630573\":{\"status\":\"UNDRAFTED\"},\"1630574\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":58},\"1630577\":{\"status\":\"UNDRAFTED\"},\"1630578\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":16},\"1630579\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":58},\"1630581\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":6},\"1630583\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":30},\"1630587\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":42},\"1630590\":{\"status\":\"UNDRAFTED\"},\"1630591\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":5},\"1630592\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":51},\"1630595\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":1},\"1630596\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":1,\"pickNumber\":3},\"1630598\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":55},\"1630604\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":41},\"1630611\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":55},\"1630619\":{\"status\":\"UNDRAFTED\"},\"1630623\":{\"status\":\"UNDRAFTED\"},\"1630625\":{\"status\":\"DRAFTED\",\"year\":2021,\"round\":2,\"pickNumber\":46},\"1630631\":{\"status\":\"UNDRAFTED\"},\"1630639\":{\"status\":\"UNDRAFTED\"},\"1630643\":{\"status\":\"UNDRAFTED\"},\"1630644\":{\"status\":\"UNDRAFTED\"},\"1630658\":{\"status\":\"UNDRAFTED\"},\"1630692\":{\"status\":\"UNDRAFTED\"},\"1630695\":{\"status\":\"UNDRAFTED\"},\"1630696\":{\"status\":\"UNDRAFTED\"},\"1630699\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":24},\"1630700\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":8},\"1630702\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":37},\"1630703\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":3},\"1630811\":{\"status\":\"UNDRAFTED\"},\"1630828\":{\"status\":\"UNDRAFTED\"},\"1630846\":{\"status\":\"UNDRAFTED\"},\"1631094\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":1},\"1631095\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":3},\"1631096\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":2},\"1631097\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":6},\"1631099\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":4},\"1631101\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":7},\"1631102\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":29},\"1631103\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":20},\"1631104\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":25},\"1631105\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":13},\"1631106\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":17},\"1631107\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":27},\"1631108\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":35},\"1631109\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":15},\"1631110\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":9},\"1631111\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":26},\"1631114\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":12},\"1631116\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":28},\"1631117\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":22},\"1631119\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":34},\"1631120\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":53},\"1631121\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":40},\"1631123\":{\"status\":\"UNDRAFTED\"},\"1631124\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":29},\"1631126\":{\"status\":\"UNDRAFTED\"},\"1631127\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":48},\"1631128\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":21},\"1631131\":{\"status\":\"UNDRAFTED\"},\"1631132\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":33},\"1631133\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":57},\"1631157\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":44},\"1631159\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":33},\"1631165\":{\"status\":\"UNDRAFTED\"},\"1631166\":{\"status\":\"UNDRAFTED\"},\"1631169\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":45},\"1631170\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":18},\"1631172\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":11},\"1631199\":{\"status\":\"UNDRAFTED\"},\"1631200\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":23},\"1631204\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":25},\"1631207\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":18},\"1631211\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":42},\"1631212\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":30},\"1631213\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":51},\"1631215\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":39},\"1631216\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":32},\"1631217\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":43},\"1631218\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":57},\"1631219\":{\"status\":\"UNDRAFTED\"},\"1631221\":{\"status\":\"UNDRAFTED\"},\"1631222\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":19},\"1631223\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":1,\"pickNumber\":23},\"1631230\":{\"status\":\"UNDRAFTED\"},\"1631243\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":39},\"1631245\":{\"status\":\"UNDRAFTED\"},\"1631248\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":30},\"1631250\":{\"status\":\"UNDRAFTED\"},\"1631255\":{\"status\":\"DRAFTED\",\"year\":2022,\"round\":2,\"pickNumber\":52},\"1631260\":{\"status\":\"UNDRAFTED\"},\"1631288\":{\"status\":\"UNDRAFTED\"},\"1631321\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":44},\"1631323\":{\"status\":\"UNDRAFTED\"},\"1631338\":{\"status\":\"UNDRAFTED\"},\"1631342\":{\"status\":\"UNDRAFTED\"},\"1631457\":{\"status\":\"UNDRAFTED\"},\"1631466\":{\"status\":\"UNDRAFTED\"},\"1641705\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":1},\"1641706\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":2},\"1641707\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":9},\"1641708\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":4},\"1641709\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":5},\"1641710\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":6},\"1641711\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":13},\"1641712\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":43},\"1641713\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":45},\"1641715\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":20},\"1641716\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":8},\"1641717\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":10},\"1641718\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":16},\"1641722\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":14},\"1641723\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":15},\"1641724\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":11},\"1641725\":{\"status\":\"UNDRAFTED\"},\"1641726\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":12},\"1641729\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":28},\"1641730\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":21},\"1641731\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":7},\"1641733\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":27},\"1641737\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":41},\"1641738\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":30},\"1641739\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":52},\"1641740\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":53},\"1641744\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":9},\"1641745\":{\"status\":\"UNDRAFTED\"},\"1641747\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":22},\"1641748\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":36},\"1641750\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":34},\"1641751\":{\"status\":\"UNDRAFTED\"},\"1641755\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":56},\"1641757\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":48},\"1641759\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":40},\"1641761\":{\"status\":\"UNDRAFTED\"},\"1641763\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":35},\"1641764\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":19},\"1641765\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":24},\"1641767\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":1,\"pickNumber\":26},\"1641771\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":54},\"1641772\":{\"status\":\"UNDRAFTED\"},\"1641774\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":42},\"1641775\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":38},\"1641780\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":35},\"1641783\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":18},\"1641790\":{\"status\":\"UNDRAFTED\"},\"1641794\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":26},\"1641796\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":44},\"1641800\":{\"status\":\"UNDRAFTED\"},\"1641807\":{\"status\":\"UNDRAFTED\"},\"1641810\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":47},\"1641824\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":11},\"1641842\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":5},\"1641844\":{\"status\":\"DRAFTED\",\"year\":2023,\"round\":2,\"pickNumber\":56},\"1641854\":{\"status\":\"UNDRAFTED\"},\"1641868\":{\"status\":\"UNDRAFTED\"},\"1641869\":{\"status\":\"UNDRAFTED\"},\"1641989\":{\"status\":\"UNDRAFTED\"},\"1641998\":{\"status\":\"UNDRAFTED\"},\"1642066\":{\"status\":\"UNDRAFTED\"},\"1642258\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":1},\"1642259\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":2},\"1642260\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":12},\"1642261\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":17},\"1642262\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":10},\"1642263\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":3},\"1642264\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":4},\"1642265\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":8},\"1642266\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":19},\"1642267\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":14},\"1642268\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":29},\"1642269\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":13},\"1642270\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":7},\"1642271\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":32},\"1642272\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":16},\"1642273\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":24},\"1642274\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":21},\"1642275\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":6},\"1642276\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":15},\"1642277\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":35},\"1642278\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":34},\"1642281\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":20},\"1642284\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":29},\"1642285\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":53},\"1642345\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":40},\"1642346\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":28},\"1642347\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":45},\"1642348\":{\"status\":\"UNDRAFTED\"},\"1642349\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":38},\"1642350\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":35},\"1642352\":{\"status\":\"UNDRAFTED\"},\"1642353\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":46},\"1642354\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":42},\"1642355\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":55},\"1642357\":{\"status\":\"UNDRAFTED\"},\"1642358\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":23},\"1642359\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":1,\"pickNumber\":25},\"1642363\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":24},\"1642364\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":43},\"1642366\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":52},\"1642367\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":31},\"1642369\":{\"status\":\"UNDRAFTED\"},\"1642377\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":39},\"1642378\":{\"status\":\"UNDRAFTED\"},\"1642382\":{\"status\":\"UNDRAFTED\"},\"1642383\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":18},\"1642384\":{\"status\":\"UNDRAFTED\"},\"1642389\":{\"status\":\"UNDRAFTED\"},\"1642391\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":53},\"1642392\":{\"status\":\"UNDRAFTED\"},\"1642394\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":36},\"1642396\":{\"status\":\"UNDRAFTED\"},\"1642400\":{\"status\":\"UNDRAFTED\"},\"1642402\":{\"status\":\"DRAFTED\",\"year\":2024,\"round\":2,\"pickNumber\":50},\"1642403\":{\"status\":\"UNDRAFTED\"},\"1642404\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":37},\"1642419\":{\"status\":\"UNDRAFTED\"},\"1642434\":{\"status\":\"UNDRAFTED\"},\"1642443\":{\"status\":\"UNDRAFTED\"},\"1642449\":{\"status\":\"UNDRAFTED\"},\"1642450\":{\"status\":\"UNDRAFTED\"},\"1642461\":{\"status\":\"UNDRAFTED\"},\"1642481\":{\"status\":\"UNDRAFTED\"},\"1642484\":{\"status\":\"UNDRAFTED\"},\"1642490\":{\"status\":\"UNDRAFTED\"},\"1642502\":{\"status\":\"UNDRAFTED\"},\"1642504\":{\"status\":\"UNDRAFTED\"},\"1642530\":{\"status\":\"UNDRAFTED\"},\"1642843\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":1},\"1642844\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":2},\"1642845\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":3},\"1642846\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":5},\"1642847\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":7},\"1642848\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":6},\"1642849\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":19},\"1642850\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":15},\"1642851\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":4},\"1642852\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":13},\"1642853\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":31},\"1642854\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":23},\"1642855\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":12},\"1642856\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":8},\"1642857\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":20},\"1642859\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":25},\"1642860\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":21},\"1642862\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":29},\"1642863\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":10},\"1642864\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":28},\"1642865\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":11},\"1642866\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":17},\"1642867\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":9},\"1642868\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":14},\"1642869\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":32},\"1642870\":{\"status\":\"UNDRAFTED\"},\"1642873\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":46},\"1642874\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":27},\"1642875\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":42},\"1642876\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":36},\"1642877\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":40},\"1642878\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":49},\"1642879\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":26},\"1642880\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":38},\"1642881\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":47},\"1642883\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":33},\"1642884\":{\"status\":\"UNDRAFTED\"},\"1642885\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":51},\"1642886\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":41},\"1642889\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":22},\"1642892\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":16},\"1642893\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":52},\"1642905\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":16},\"1642907\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":11},\"1642910\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":53},\"1642911\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":45},\"1642912\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":33},\"1642914\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":48},\"1642917\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":57},\"1642918\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":39},\"1642920\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":50},\"1642923\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":41},\"1642926\":{\"status\":\"UNDRAFTED\"},\"1642927\":{\"status\":\"UNDRAFTED\"},\"1642928\":{\"status\":\"UNDRAFTED\"},\"1642933\":{\"status\":\"UNDRAFTED\"},\"1642935\":{\"status\":\"UNDRAFTED\"},\"1642938\":{\"status\":\"UNDRAFTED\"},\"1642942\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":59},\"1642948\":{\"status\":\"UNDRAFTED\"},\"1642949\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":30},\"1642950\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":55},\"1642951\":{\"status\":\"UNDRAFTED\"},\"1642954\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":56},\"1642959\":{\"status\":\"UNDRAFTED\"},\"1642962\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":1,\"pickNumber\":22},\"1642964\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":44},\"1642967\":{\"status\":\"UNDRAFTED\"},\"1643007\":{\"status\":\"DRAFTED\",\"year\":2025,\"round\":2,\"pickNumber\":54},\"1643016\":{\"status\":\"UNDRAFTED\"},\"1643018\":{\"status\":\"UNDRAFTED\"},\"1643024\":{\"status\":\"UNDRAFTED\"},\"1643047\":{\"status\":\"UNDRAFTED\"},\"1643052\":{\"status\":\"UNDRAFTED\"},\"1643060\":{\"status\":\"UNDRAFTED\"},\"1643070\":{\"status\":\"UNDRAFTED\"},\"1643093\":{\"status\":\"UNDRAFTED\"},\"1643148\":{\"status\":\"UNDRAFTED\"},\"1643257\":{\"status\":\"UNDRAFTED\"},\"1643394\":{\"status\":\"UNDRAFTED\"},\"1643407\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":1},\"1643408\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":2},\"1643409\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":3},\"1643410\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":4},\"1643411\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":7},\"1643412\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":8},\"1643413\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":5},\"1643414\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":6},\"1643415\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":10},\"1643416\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":27},\"1643417\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":13},\"1643418\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":24},\"1643419\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":14},\"1643509\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":34},\"1643510\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":21},\"1643512\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":19},\"1643515\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":18},\"1643516\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":9},\"1643517\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":15},\"1643519\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":20},\"1643520\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":30},\"1643530\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":12},\"1643536\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":17},\"1643538\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":28},\"1643539\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":52},\"1643542\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":26},\"1643544\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":23},\"1643547\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":1,\"pickNumber\":25},\"1643548\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":43},\"1643551\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":42},\"1643552\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":38},\"1643553\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":37},\"1643555\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":58},\"1643558\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":50},\"1643564\":{\"status\":\"UNDRAFTED\"},\"1643567\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":45},\"1643568\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":55},\"1643570\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":31},\"1643572\":{\"status\":\"UNDRAFTED\"},\"1643573\":{\"status\":\"UNDRAFTED\"},\"1643575\":{\"status\":\"UNDRAFTED\"},\"1643576\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":44},\"1643588\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":48},\"1643590\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":46},\"1643591\":{\"status\":\"UNDRAFTED\"},\"1643592\":{\"status\":\"UNDRAFTED\"},\"1643593\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":51},\"1643595\":{\"status\":\"UNDRAFTED\"},\"1643614\":{\"status\":\"UNDRAFTED\"},\"1643620\":{\"status\":\"UNDRAFTED\"},\"1643621\":{\"status\":\"UNDRAFTED\"},\"1643624\":{\"status\":\"DRAFTED\",\"year\":2026,\"round\":2,\"pickNumber\":49},\"1643627\":{\"status\":\"UNDRAFTED\"},\"1643633\":{\"status\":\"UNDRAFTED\"},\"1643634\":{\"status\":\"UNDRAFTED\"},\"1643637\":{\"status\":\"UNDRAFTED\"},\"1643640\":{\"status\":\"UNDRAFTED\"},\"1643655\":{\"status\":\"UNDRAFTED\"},\"1643709\":{\"status\":\"UNDRAFTED\"},\"1643710\":{\"status\":\"UNDRAFTED\"},\"1643717\":{\"status\":\"UNDRAFTED\"},\"1643724\":{\"status\":\"UNDRAFTED\"},\"1643727\":{\"status\":\"UNDRAFTED\"},\"1643732\":{\"status\":\"UNDRAFTED\"},\"1643738\":{\"status\":\"UNDRAFTED\"},\"1643740\":{\"status\":\"UNDRAFTED\"},\"1643744\":{\"status\":\"UNDRAFTED\"},\"1643754\":{\"status\":\"UNDRAFTED\"},\"1643758\":{\"status\":\"UNDRAFTED\"},\"1643761\":{\"status\":\"UNDRAFTED\"},\"1643778\":{\"status\":\"UNDRAFTED\"},\"1643792\":{\"status\":\"UNDRAFTED\"},\"1643813\":{\"status\":\"UNDRAFTED\"}},\"hupuToNba\":{}}");
	d["customDraftProspects"] = JSON.parse("[{\"identityId\":\"DRAFT-CUSTOM-02\",\"name\":\"刘政禧\",\"position\":\"SG\",\"secondaryPosition\":\"SF\",\"heightCm\":198,\"weightKg\":100,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-02-v2.webp\",\"draftComparisonPlayerId\":\"nba:893\",\"draftComparisonPlayerName\":\"迈克尔·乔丹\",\"values\":{\"closeShot\":83,\"drivingLayup\":81,\"drivingDunk\":90,\"standingDunk\":65,\"postControl\":81,\"midRange\":84,\"threePoint\":75,\"freeThrow\":71,\"passAccuracy\":71,\"ballHandle\":75,\"speedWithBall\":78,\"interiorDefense\":61,\"perimeterDefense\":83,\"steal\":77,\"block\":52,\"offensiveRebound\":51,\"defensiveRebound\":55,\"speed\":77,\"agility\":89,\"strength\":63,\"vertical\":87,\"stamina\":90,\"offensiveJudgment\":78,\"defensiveJudgment\":82},\"ceilings\":{\"closeShot\":96,\"drivingLayup\":96,\"drivingDunk\":97,\"standingDunk\":69,\"postControl\":94,\"midRange\":97,\"threePoint\":86,\"freeThrow\":82,\"passAccuracy\":81,\"ballHandle\":86,\"speedWithBall\":84,\"interiorDefense\":69,\"perimeterDefense\":96,\"steal\":89,\"block\":58,\"offensiveRebound\":57,\"defensiveRebound\":62,\"speed\":83,\"agility\":96,\"strength\":67,\"vertical\":94,\"stamina\":97,\"offensiveJudgment\":95,\"defensiveJudgment\":97}},{\"identityId\":\"DRAFT-CUSTOM-03\",\"name\":\"左若澄\",\"position\":\"PG\",\"heightCm\":191,\"weightKg\":93,\"initialOverall\":79,\"potential\":98,\"portraitPath\":\"./custom-portraits/draft-custom-03-v2.webp\",\"draftComparisonPlayerId\":\"nba:201939\",\"draftComparisonPlayerName\":\"斯蒂芬·库里\",\"values\":{\"closeShot\":77,\"drivingLayup\":82,\"drivingDunk\":39,\"standingDunk\":31,\"postControl\":38,\"midRange\":80,\"threePoint\":84,\"freeThrow\":78,\"passAccuracy\":83,\"ballHandle\":82,\"speedWithBall\":87,\"interiorDefense\":35,\"perimeterDefense\":72,\"steal\":68,\"block\":39,\"offensiveRebound\":40,\"defensiveRebound\":51,\"speed\":87,\"agility\":80,\"strength\":54,\"vertical\":75,\"stamina\":90,\"offensiveJudgment\":79,\"defensiveJudgment\":73},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":97,\"drivingDunk\":43,\"standingDunk\":33,\"postControl\":42,\"midRange\":94,\"threePoint\":99,\"freeThrow\":92,\"passAccuracy\":98,\"ballHandle\":97,\"speedWithBall\":94,\"interiorDefense\":37,\"perimeterDefense\":84,\"steal\":79,\"block\":43,\"offensiveRebound\":44,\"defensiveRebound\":58,\"speed\":94,\"agility\":86,\"strength\":57,\"vertical\":80,\"stamina\":98,\"offensiveJudgment\":98,\"defensiveJudgment\":87}},{\"identityId\":\"DRAFT-CUSTOM-04\",\"name\":\"王子翰\",\"position\":\"SF\",\"heightCm\":203,\"weightKg\":115,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-04-v2.webp\",\"draftComparisonPlayerId\":\"nba:2544\",\"draftComparisonPlayerName\":\"勒布朗·詹姆斯\",\"values\":{\"closeShot\":80,\"drivingLayup\":80,\"drivingDunk\":87,\"standingDunk\":65,\"postControl\":75,\"midRange\":76,\"threePoint\":69,\"freeThrow\":64,\"passAccuracy\":73,\"ballHandle\":73,\"speedWithBall\":86,\"interiorDefense\":68,\"perimeterDefense\":80,\"steal\":54,\"block\":46,\"offensiveRebound\":46,\"defensiveRebound\":69,\"speed\":87,\"agility\":88,\"strength\":87,\"vertical\":86,\"stamina\":89,\"offensiveJudgment\":77,\"defensiveJudgment\":75},\"ceilings\":{\"closeShot\":95,\"drivingLayup\":98,\"drivingDunk\":94,\"standingDunk\":69,\"postControl\":88,\"midRange\":90,\"threePoint\":80,\"freeThrow\":74,\"passAccuracy\":86,\"ballHandle\":85,\"speedWithBall\":93,\"interiorDefense\":79,\"perimeterDefense\":95,\"steal\":61,\"block\":51,\"offensiveRebound\":51,\"defensiveRebound\":81,\"speed\":94,\"agility\":95,\"strength\":95,\"vertical\":93,\"stamina\":97,\"offensiveJudgment\":96,\"defensiveJudgment\":94}},{\"identityId\":\"DRAFT-CUSTOM-05\",\"name\":\"马屈石\",\"position\":\"PF\",\"secondaryPosition\":\"C\",\"heightCm\":220,\"weightKg\":101.1,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-05-v2.webp\",\"draftComparisonPlayerId\":\"nba:1641705\",\"draftComparisonPlayerName\":\"维克托·文班亚马\",\"values\":{\"closeShot\":79,\"drivingLayup\":76,\"drivingDunk\":82,\"standingDunk\":91,\"postControl\":76,\"midRange\":74,\"threePoint\":72,\"freeThrow\":73,\"passAccuracy\":66,\"ballHandle\":69,\"speedWithBall\":66,\"interiorDefense\":82,\"perimeterDefense\":72,\"steal\":58,\"block\":83,\"offensiveRebound\":67,\"defensiveRebound\":83,\"speed\":67,\"agility\":70,\"strength\":68,\"vertical\":72,\"stamina\":89,\"offensiveJudgment\":75,\"defensiveJudgment\":77},\"ceilings\":{\"closeShot\":93,\"drivingLayup\":89,\"drivingDunk\":88,\"standingDunk\":98,\"postControl\":89,\"midRange\":87,\"threePoint\":84,\"freeThrow\":86,\"passAccuracy\":77,\"ballHandle\":81,\"speedWithBall\":71,\"interiorDefense\":97,\"perimeterDefense\":84,\"steal\":67,\"block\":99,\"offensiveRebound\":78,\"defensiveRebound\":98,\"speed\":72,\"agility\":75,\"strength\":73,\"vertical\":77,\"stamina\":97,\"offensiveJudgment\":94,\"defensiveJudgment\":94}},{\"identityId\":\"DRAFT-CUSTOM-06\",\"name\":\"吴泽永豪\",\"position\":\"PF\",\"secondaryPosition\":\"C\",\"heightCm\":198,\"weightKg\":100,\"initialOverall\":79,\"potential\":98,\"portraitPath\":\"./custom-portraits/draft-custom-06-v2.webp\",\"draftComparisonPlayerId\":\"nba:203110\",\"draftComparisonPlayerName\":\"德雷蒙德·格林\",\"values\":{\"closeShot\":71,\"drivingLayup\":72,\"drivingDunk\":77,\"standingDunk\":66,\"postControl\":68,\"midRange\":45,\"threePoint\":40,\"freeThrow\":68,\"passAccuracy\":78,\"ballHandle\":71,\"speedWithBall\":78,\"interiorDefense\":82,\"perimeterDefense\":68,\"steal\":78,\"block\":75,\"offensiveRebound\":62,\"defensiveRebound\":78,\"speed\":78,\"agility\":80,\"strength\":84,\"vertical\":73,\"stamina\":86,\"offensiveJudgment\":71,\"defensiveJudgment\":80},\"ceilings\":{\"closeShot\":84,\"drivingLayup\":86,\"drivingDunk\":83,\"standingDunk\":71,\"postControl\":80,\"midRange\":51,\"threePoint\":45,\"freeThrow\":80,\"passAccuracy\":93,\"ballHandle\":85,\"speedWithBall\":84,\"interiorDefense\":99,\"perimeterDefense\":81,\"steal\":93,\"block\":90,\"offensiveRebound\":73,\"defensiveRebound\":93,\"speed\":84,\"agility\":86,\"strength\":93,\"vertical\":78,\"stamina\":95,\"offensiveJudgment\":90,\"defensiveJudgment\":99}},{\"identityId\":\"DRAFT-CUSTOM-07\",\"name\":\"谢坤豪\",\"position\":\"PG\",\"heightCm\":195,\"weightKg\":85,\"initialOverall\":78,\"potential\":91,\"portraitPath\":\"./custom-portraits/draft-custom-07-v1.webp\",\"draftComparisonPlayerId\":\"nba:467\",\"draftComparisonPlayerName\":\"杰森·基德\",\"values\":{\"closeShot\":72,\"drivingLayup\":80,\"drivingDunk\":28,\"standingDunk\":25,\"postControl\":61,\"midRange\":76,\"threePoint\":69,\"freeThrow\":70,\"passAccuracy\":83,\"ballHandle\":80,\"speedWithBall\":84,\"interiorDefense\":61,\"perimeterDefense\":80,\"steal\":83,\"block\":29,\"offensiveRebound\":41,\"defensiveRebound\":67,\"speed\":84,\"agility\":85,\"strength\":64,\"vertical\":74,\"stamina\":86,\"offensiveJudgment\":79,\"defensiveJudgment\":80},\"ceilings\":{\"closeShot\":81,\"drivingLayup\":90,\"drivingDunk\":29,\"standingDunk\":25,\"postControl\":68,\"midRange\":85,\"threePoint\":77,\"freeThrow\":78,\"passAccuracy\":94,\"ballHandle\":90,\"speedWithBall\":90,\"interiorDefense\":68,\"perimeterDefense\":90,\"steal\":94,\"block\":30,\"offensiveRebound\":44,\"defensiveRebound\":75,\"speed\":90,\"agility\":92,\"strength\":68,\"vertical\":79,\"stamina\":93,\"offensiveJudgment\":93,\"defensiveJudgment\":91}},{\"identityId\":\"DRAFT-CUSTOM-09\",\"name\":\"巫泳贤\",\"position\":\"C\",\"heightCm\":230,\"weightKg\":135,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-09-v2.webp\",\"draftComparisonPlayerId\":\"nba:1641705\",\"draftComparisonPlayerName\":\"维克托·文班亚马\",\"values\":{\"closeShot\":79,\"drivingLayup\":75,\"drivingDunk\":81,\"standingDunk\":89,\"postControl\":75,\"midRange\":73,\"threePoint\":75,\"freeThrow\":72,\"passAccuracy\":65,\"ballHandle\":68,\"speedWithBall\":65,\"interiorDefense\":82,\"perimeterDefense\":71,\"steal\":57,\"block\":83,\"offensiveRebound\":68,\"defensiveRebound\":83,\"speed\":66,\"agility\":68,\"strength\":77,\"vertical\":71,\"stamina\":88,\"offensiveJudgment\":74,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":93,\"drivingLayup\":88,\"drivingDunk\":87,\"standingDunk\":96,\"postControl\":89,\"midRange\":86,\"threePoint\":88,\"freeThrow\":85,\"passAccuracy\":76,\"ballHandle\":79,\"speedWithBall\":69,\"interiorDefense\":97,\"perimeterDefense\":83,\"steal\":65,\"block\":99,\"offensiveRebound\":79,\"defensiveRebound\":98,\"speed\":71,\"agility\":73,\"strength\":83,\"vertical\":76,\"stamina\":97,\"offensiveJudgment\":93,\"defensiveJudgment\":94}},{\"identityId\":\"DRAFT-CUSTOM-10\",\"name\":\"邓亭\",\"position\":\"C\",\"secondaryPosition\":\"PG\",\"heightCm\":233,\"weightKg\":157,\"initialOverall\":81,\"potential\":98,\"portraitPath\":\"./custom-portraits/draft-custom-10-v2.webp\",\"draftComparisonPlayerId\":\"nba:203999\",\"draftComparisonPlayerName\":\"尼古拉·约基奇\",\"values\":{\"closeShot\":85,\"drivingLayup\":77,\"drivingDunk\":70,\"standingDunk\":89,\"postControl\":80,\"midRange\":63,\"threePoint\":61,\"freeThrow\":71,\"passAccuracy\":85,\"ballHandle\":73,\"speedWithBall\":57,\"interiorDefense\":83,\"perimeterDefense\":54,\"steal\":48,\"block\":85,\"offensiveRebound\":47,\"defensiveRebound\":55,\"speed\":59,\"agility\":43,\"strength\":90,\"vertical\":59,\"stamina\":90,\"offensiveJudgment\":80,\"defensiveJudgment\":63},\"ceilings\":{\"closeShot\":99,\"drivingLayup\":91,\"drivingDunk\":75,\"standingDunk\":96,\"postControl\":93,\"midRange\":72,\"threePoint\":70,\"freeThrow\":82,\"passAccuracy\":99,\"ballHandle\":85,\"speedWithBall\":60,\"interiorDefense\":97,\"perimeterDefense\":61,\"steal\":53,\"block\":99,\"offensiveRebound\":52,\"defensiveRebound\":62,\"speed\":63,\"agility\":47,\"strength\":97,\"vertical\":63,\"stamina\":97,\"offensiveJudgment\":99,\"defensiveJudgment\":73}},{\"identityId\":\"DRAFT-CUSTOM-11\",\"name\":\"张嘉文\",\"position\":\"C\",\"heightCm\":215,\"weightKg\":110,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-11-v2.webp\",\"values\":{\"closeShot\":78,\"drivingLayup\":60,\"drivingDunk\":70,\"standingDunk\":89,\"postControl\":73,\"midRange\":68,\"threePoint\":59,\"freeThrow\":73,\"passAccuracy\":67,\"ballHandle\":60,\"speedWithBall\":65,\"interiorDefense\":82,\"perimeterDefense\":70,\"steal\":79,\"block\":79,\"offensiveRebound\":79,\"defensiveRebound\":79,\"speed\":80,\"agility\":78,\"strength\":83,\"vertical\":86,\"stamina\":84,\"offensiveJudgment\":70,\"defensiveJudgment\":79},\"ceilings\":{\"closeShot\":94,\"drivingLayup\":71,\"drivingDunk\":75,\"standingDunk\":98,\"postControl\":87,\"midRange\":81,\"threePoint\":69,\"freeThrow\":87,\"passAccuracy\":80,\"ballHandle\":70,\"speedWithBall\":69,\"interiorDefense\":99,\"perimeterDefense\":84,\"steal\":95,\"block\":95,\"offensiveRebound\":95,\"defensiveRebound\":95,\"speed\":86,\"agility\":84,\"strength\":92,\"vertical\":93,\"stamina\":93,\"offensiveJudgment\":89,\"defensiveJudgment\":99}},{\"identityId\":\"DRAFT-CUSTOM-12\",\"name\":\"刘奎尔\",\"position\":\"C\",\"secondaryPosition\":\"PF\",\"heightCm\":223,\"weightKg\":131,\"initialOverall\":77,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-12-v2.webp\",\"draftComparisonPlayerId\":\"nba:406\",\"draftComparisonPlayerName\":\"沙奎尔·奥尼尔\",\"values\":{\"closeShot\":76,\"drivingLayup\":75,\"drivingDunk\":85,\"standingDunk\":85,\"postControl\":76,\"midRange\":34,\"threePoint\":26,\"freeThrow\":51,\"passAccuracy\":52,\"ballHandle\":55,\"speedWithBall\":36,\"interiorDefense\":75,\"perimeterDefense\":46,\"steal\":66,\"block\":77,\"offensiveRebound\":76,\"defensiveRebound\":76,\"speed\":71,\"agility\":46,\"strength\":84,\"vertical\":84,\"stamina\":83,\"offensiveJudgment\":66,\"defensiveJudgment\":72},\"ceilings\":{\"closeShot\":97,\"drivingLayup\":97,\"drivingDunk\":97,\"standingDunk\":98,\"postControl\":97,\"midRange\":37,\"threePoint\":26,\"freeThrow\":61,\"passAccuracy\":63,\"ballHandle\":68,\"speedWithBall\":40,\"interiorDefense\":97,\"perimeterDefense\":55,\"steal\":83,\"block\":98,\"offensiveRebound\":97,\"defensiveRebound\":97,\"speed\":77,\"agility\":55,\"strength\":98,\"vertical\":94,\"stamina\":97,\"offensiveJudgment\":89,\"defensiveJudgment\":98}},{\"identityId\":\"DRAFT-CUSTOM-14\",\"name\":\"李禹修\",\"position\":\"SG\",\"secondaryPosition\":\"SF\",\"heightCm\":198,\"weightKg\":85,\"initialOverall\":70,\"potential\":95,\"portraitPath\":\"./custom-portraits/draft-custom-14-v2.webp\",\"draftComparisonPlayerId\":\"nba:1503\",\"draftComparisonPlayerName\":\"特雷西·麦克格雷迪\",\"values\":{\"closeShot\":68,\"drivingLayup\":71,\"drivingDunk\":79,\"standingDunk\":66,\"postControl\":57,\"midRange\":71,\"threePoint\":68,\"freeThrow\":61,\"passAccuracy\":62,\"ballHandle\":68,\"speedWithBall\":72,\"interiorDefense\":52,\"perimeterDefense\":62,\"steal\":48,\"block\":39,\"offensiveRebound\":31,\"defensiveRebound\":48,\"speed\":79,\"agility\":72,\"strength\":59,\"vertical\":82,\"stamina\":77,\"offensiveJudgment\":64,\"defensiveJudgment\":61},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":96,\"drivingDunk\":94,\"standingDunk\":75,\"postControl\":74,\"midRange\":96,\"threePoint\":91,\"freeThrow\":80,\"passAccuracy\":82,\"ballHandle\":92,\"speedWithBall\":85,\"interiorDefense\":66,\"perimeterDefense\":82,\"steal\":61,\"block\":47,\"offensiveRebound\":35,\"defensiveRebound\":60,\"speed\":91,\"agility\":82,\"strength\":68,\"vertical\":95,\"stamina\":95,\"offensiveJudgment\":93,\"defensiveJudgment\":88}},{\"identityId\":\"DRAFT-CUSTOM-16\",\"name\":\"袁淳风\",\"position\":\"SF\",\"secondaryPosition\":\"PF\",\"heightCm\":206,\"weightKg\":110,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-16-v2.webp\",\"draftComparisonPlayerId\":\"nba:1905\",\"draftComparisonPlayerName\":\"安德烈·基里连科\",\"values\":{\"closeShot\":76,\"drivingLayup\":78,\"drivingDunk\":70,\"standingDunk\":63,\"postControl\":74,\"midRange\":78,\"threePoint\":74,\"freeThrow\":73,\"passAccuracy\":74,\"ballHandle\":74,\"speedWithBall\":75,\"interiorDefense\":75,\"perimeterDefense\":71,\"steal\":81,\"block\":83,\"offensiveRebound\":75,\"defensiveRebound\":77,\"speed\":78,\"agility\":84,\"strength\":73,\"vertical\":78,\"stamina\":85,\"offensiveJudgment\":73,\"defensiveJudgment\":82},\"ceilings\":{\"closeShot\":89,\"drivingLayup\":91,\"drivingDunk\":75,\"standingDunk\":67,\"postControl\":86,\"midRange\":91,\"threePoint\":86,\"freeThrow\":85,\"passAccuracy\":86,\"ballHandle\":86,\"speedWithBall\":80,\"interiorDefense\":87,\"perimeterDefense\":82,\"steal\":95,\"block\":97,\"offensiveRebound\":87,\"defensiveRebound\":90,\"speed\":84,\"agility\":91,\"strength\":78,\"vertical\":84,\"stamina\":92,\"offensiveJudgment\":89,\"defensiveJudgment\":97}},{\"identityId\":\"DRAFT-CUSTOM-17\",\"name\":\"贾斯汀\",\"position\":\"SF\",\"secondaryPosition\":\"PF\",\"heightCm\":208,\"weightKg\":115,\"initialOverall\":78,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-17-v2.webp\",\"draftComparisonPlayerId\":\"nba:201142\",\"draftComparisonPlayerName\":\"凯文·杜兰特\",\"values\":{\"closeShot\":79,\"drivingLayup\":78,\"drivingDunk\":78,\"standingDunk\":58,\"postControl\":71,\"midRange\":79,\"threePoint\":73,\"freeThrow\":73,\"passAccuracy\":66,\"ballHandle\":71,\"speedWithBall\":71,\"interiorDefense\":66,\"perimeterDefense\":79,\"steal\":75,\"block\":46,\"offensiveRebound\":33,\"defensiveRebound\":59,\"speed\":75,\"agility\":81,\"strength\":61,\"vertical\":73,\"stamina\":86,\"offensiveJudgment\":72,\"defensiveJudgment\":77},\"ceilings\":{\"closeShot\":97,\"drivingLayup\":96,\"drivingDunk\":86,\"standingDunk\":62,\"postControl\":87,\"midRange\":98,\"threePoint\":89,\"freeThrow\":90,\"passAccuracy\":80,\"ballHandle\":87,\"speedWithBall\":77,\"interiorDefense\":80,\"perimeterDefense\":97,\"steal\":92,\"block\":53,\"offensiveRebound\":36,\"defensiveRebound\":71,\"speed\":81,\"agility\":88,\"strength\":65,\"vertical\":78,\"stamina\":98,\"offensiveJudgment\":94,\"defensiveJudgment\":97}},{\"identityId\":\"DRAFT-CUSTOM-18\",\"name\":\"灭建国\",\"position\":\"C\",\"secondaryPosition\":\"PF\",\"heightCm\":230,\"weightKg\":140,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-18-v2.webp\",\"draftComparisonPlayerId\":\"nba:406\",\"draftComparisonPlayerName\":\"沙奎尔·奥尼尔\",\"values\":{\"closeShot\":81,\"drivingLayup\":77,\"drivingDunk\":86,\"standingDunk\":89,\"postControl\":81,\"midRange\":43,\"threePoint\":31,\"freeThrow\":53,\"passAccuracy\":58,\"ballHandle\":53,\"speedWithBall\":33,\"interiorDefense\":80,\"perimeterDefense\":50,\"steal\":63,\"block\":80,\"offensiveRebound\":82,\"defensiveRebound\":82,\"speed\":76,\"agility\":55,\"strength\":89,\"vertical\":89,\"stamina\":88,\"offensiveJudgment\":71,\"defensiveJudgment\":75},\"ceilings\":{\"closeShot\":98,\"drivingLayup\":94,\"drivingDunk\":94,\"standingDunk\":98,\"postControl\":98,\"midRange\":49,\"threePoint\":33,\"freeThrow\":62,\"passAccuracy\":68,\"ballHandle\":61,\"speedWithBall\":36,\"interiorDefense\":97,\"perimeterDefense\":58,\"steal\":75,\"block\":97,\"offensiveRebound\":99,\"defensiveRebound\":99,\"speed\":82,\"agility\":58,\"strength\":99,\"vertical\":96,\"stamina\":98,\"offensiveJudgment\":91,\"defensiveJudgment\":95}},{\"identityId\":\"DRAFT-CUSTOM-19\",\"name\":\"张典\",\"position\":\"PF\",\"secondaryPosition\":\"C\",\"heightCm\":231,\"weightKg\":124,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-19-v2.webp\",\"draftComparisonPlayerId\":\"nba:1641705\",\"draftComparisonPlayerName\":\"维克托·文班亚马\",\"values\":{\"closeShot\":77,\"drivingLayup\":73,\"drivingDunk\":79,\"standingDunk\":87,\"postControl\":74,\"midRange\":76,\"threePoint\":77,\"freeThrow\":71,\"passAccuracy\":69,\"ballHandle\":65,\"speedWithBall\":60,\"interiorDefense\":81,\"perimeterDefense\":69,\"steal\":57,\"block\":83,\"offensiveRebound\":63,\"defensiveRebound\":82,\"speed\":62,\"agility\":65,\"strength\":66,\"vertical\":67,\"stamina\":88,\"offensiveJudgment\":79,\"defensiveJudgment\":79},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":86,\"drivingDunk\":85,\"standingDunk\":94,\"postControl\":87,\"midRange\":89,\"threePoint\":91,\"freeThrow\":83,\"passAccuracy\":81,\"ballHandle\":76,\"speedWithBall\":64,\"interiorDefense\":96,\"perimeterDefense\":80,\"steal\":65,\"block\":98,\"offensiveRebound\":73,\"defensiveRebound\":97,\"speed\":66,\"agility\":69,\"strength\":70,\"vertical\":72,\"stamina\":96,\"offensiveJudgment\":98,\"defensiveJudgment\":98}},{\"identityId\":\"DRAFT-CUSTOM-20\",\"name\":\"唐啵儿\",\"position\":\"SF\",\"secondaryPosition\":\"SG\",\"heightCm\":205,\"weightKg\":105,\"initialOverall\":60,\"potential\":82,\"portraitPath\":\"./custom-portraits/draft-custom-20-v1.webp\",\"draftComparisonPlayerId\":\"nba:201142\",\"draftComparisonPlayerName\":\"凯文·杜兰特\",\"values\":{\"closeShot\":52,\"drivingLayup\":51,\"drivingDunk\":53,\"standingDunk\":39,\"postControl\":47,\"midRange\":53,\"threePoint\":52,\"freeThrow\":50,\"passAccuracy\":47,\"ballHandle\":47,\"speedWithBall\":51,\"interiorDefense\":40,\"perimeterDefense\":47,\"steal\":39,\"block\":39,\"offensiveRebound\":28,\"defensiveRebound\":40,\"speed\":52,\"agility\":56,\"strength\":42,\"vertical\":51,\"stamina\":57,\"offensiveJudgment\":49,\"defensiveJudgment\":46},\"ceilings\":{\"closeShot\":83,\"drivingLayup\":81,\"drivingDunk\":73,\"standingDunk\":53,\"postControl\":74,\"midRange\":85,\"threePoint\":78,\"freeThrow\":79,\"passAccuracy\":69,\"ballHandle\":74,\"speedWithBall\":69,\"interiorDefense\":61,\"perimeterDefense\":74,\"steal\":52,\"block\":58,\"offensiveRebound\":31,\"defensiveRebound\":61,\"speed\":69,\"agility\":75,\"strength\":56,\"vertical\":67,\"stamina\":84,\"offensiveJudgment\":81,\"defensiveJudgment\":75}},{\"identityId\":\"DRAFT-CUSTOM-21\",\"name\":\"韦家林\",\"position\":\"PG\",\"heightCm\":193,\"weightKg\":85,\"initialOverall\":77,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-21-v2.webp\",\"draftComparisonPlayerId\":\"nba:1630162\",\"draftComparisonPlayerName\":\"安东尼·爱德华兹\",\"values\":{\"closeShot\":80,\"drivingLayup\":79,\"drivingDunk\":89,\"standingDunk\":48,\"postControl\":72,\"midRange\":76,\"threePoint\":78,\"freeThrow\":70,\"passAccuracy\":75,\"ballHandle\":80,\"speedWithBall\":84,\"interiorDefense\":54,\"perimeterDefense\":77,\"steal\":55,\"block\":55,\"offensiveRebound\":36,\"defensiveRebound\":55,\"speed\":87,\"agility\":84,\"strength\":66,\"vertical\":90,\"stamina\":88,\"offensiveJudgment\":69,\"defensiveJudgment\":71},\"ceilings\":{\"closeShot\":96,\"drivingLayup\":97,\"drivingDunk\":97,\"standingDunk\":54,\"postControl\":85,\"midRange\":90,\"threePoint\":93,\"freeThrow\":82,\"passAccuracy\":89,\"ballHandle\":96,\"speedWithBall\":91,\"interiorDefense\":62,\"perimeterDefense\":91,\"steal\":63,\"block\":64,\"offensiveRebound\":39,\"defensiveRebound\":63,\"speed\":94,\"agility\":91,\"strength\":70,\"vertical\":97,\"stamina\":97,\"offensiveJudgment\":87,\"defensiveJudgment\":85}},{\"identityId\":\"DRAFT-CUSTOM-22\",\"name\":\"樱桃\",\"position\":\"SG\",\"secondaryPosition\":\"PG\",\"heightCm\":199,\"weightKg\":98,\"initialOverall\":79,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-22-v2.webp\",\"draftComparisonPlayerId\":\"nba:893\",\"draftComparisonPlayerName\":\"迈克尔·乔丹\",\"values\":{\"closeShot\":80,\"drivingLayup\":77,\"drivingDunk\":89,\"standingDunk\":65,\"postControl\":79,\"midRange\":81,\"threePoint\":65,\"freeThrow\":69,\"passAccuracy\":68,\"ballHandle\":72,\"speedWithBall\":79,\"interiorDefense\":59,\"perimeterDefense\":78,\"steal\":75,\"block\":50,\"offensiveRebound\":49,\"defensiveRebound\":53,\"speed\":78,\"agility\":90,\"strength\":63,\"vertical\":88,\"stamina\":88,\"offensiveJudgment\":75,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":97,\"drivingLayup\":97,\"drivingDunk\":98,\"standingDunk\":69,\"postControl\":95,\"midRange\":98,\"threePoint\":77,\"freeThrow\":82,\"passAccuracy\":81,\"ballHandle\":87,\"speedWithBall\":85,\"interiorDefense\":69,\"perimeterDefense\":98,\"steal\":90,\"block\":58,\"offensiveRebound\":57,\"defensiveRebound\":62,\"speed\":84,\"agility\":97,\"strength\":67,\"vertical\":95,\"stamina\":98,\"offensiveJudgment\":96,\"defensiveJudgment\":97}},{\"identityId\":\"DRAFT-CUSTOM-23\",\"name\":\"吳嘉\",\"position\":\"PF\",\"secondaryPosition\":\"C\",\"heightCm\":228,\"weightKg\":102,\"initialOverall\":79,\"potential\":97,\"portraitPath\":\"./custom-portraits/draft-custom-23-v2.webp\",\"draftComparisonPlayerId\":\"nba:1631096\",\"draftComparisonPlayerName\":\"切特·霍姆格伦\",\"values\":{\"closeShot\":81,\"drivingLayup\":77,\"drivingDunk\":92,\"standingDunk\":74,\"postControl\":72,\"midRange\":71,\"threePoint\":77,\"freeThrow\":77,\"passAccuracy\":59,\"ballHandle\":63,\"speedWithBall\":67,\"interiorDefense\":85,\"perimeterDefense\":80,\"steal\":73,\"block\":86,\"offensiveRebound\":60,\"defensiveRebound\":77,\"speed\":89,\"agility\":84,\"strength\":42,\"vertical\":92,\"stamina\":83,\"offensiveJudgment\":63,\"defensiveJudgment\":77},\"ceilings\":{\"closeShot\":93,\"drivingLayup\":88,\"drivingDunk\":99,\"standingDunk\":79,\"postControl\":82,\"midRange\":81,\"threePoint\":88,\"freeThrow\":88,\"passAccuracy\":66,\"ballHandle\":71,\"speedWithBall\":72,\"interiorDefense\":97,\"perimeterDefense\":91,\"steal\":83,\"block\":99,\"offensiveRebound\":67,\"defensiveRebound\":88,\"speed\":96,\"agility\":91,\"strength\":45,\"vertical\":99,\"stamina\":89,\"offensiveJudgment\":74,\"defensiveJudgment\":89}},{\"identityId\":\"DRAFT-CUSTOM-24\",\"name\":\"安景珩\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":200,\"weightKg\":100,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-24-v2.webp\",\"draftComparisonPlayerId\":\"nba:1938\",\"draftComparisonPlayerName\":\"马努·吉诺比利\",\"values\":{\"closeShot\":83,\"drivingLayup\":85,\"drivingDunk\":60,\"standingDunk\":42,\"postControl\":56,\"midRange\":82,\"threePoint\":82,\"freeThrow\":77,\"passAccuracy\":84,\"ballHandle\":83,\"speedWithBall\":83,\"interiorDefense\":53,\"perimeterDefense\":73,\"steal\":69,\"block\":57,\"offensiveRebound\":57,\"defensiveRebound\":64,\"speed\":83,\"agility\":78,\"strength\":56,\"vertical\":71,\"stamina\":91,\"offensiveJudgment\":81,\"defensiveJudgment\":80},\"ceilings\":{\"closeShot\":97,\"drivingLayup\":99,\"drivingDunk\":64,\"standingDunk\":46,\"postControl\":63,\"midRange\":95,\"threePoint\":95,\"freeThrow\":89,\"passAccuracy\":98,\"ballHandle\":97,\"speedWithBall\":89,\"interiorDefense\":60,\"perimeterDefense\":85,\"steal\":79,\"block\":65,\"offensiveRebound\":65,\"defensiveRebound\":73,\"speed\":89,\"agility\":84,\"strength\":59,\"vertical\":76,\"stamina\":98,\"offensiveJudgment\":99,\"defensiveJudgment\":94}},{\"identityId\":\"DRAFT-CUSTOM-25\",\"name\":\"黄金贵\",\"position\":\"SF\",\"secondaryPosition\":\"PG\",\"heightCm\":202,\"weightKg\":85,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-25-v2.webp\",\"draftComparisonPlayerId\":\"nba:2544\",\"draftComparisonPlayerName\":\"勒布朗·詹姆斯\",\"values\":{\"closeShot\":79,\"drivingLayup\":81,\"drivingDunk\":85,\"standingDunk\":64,\"postControl\":75,\"midRange\":76,\"threePoint\":79,\"freeThrow\":67,\"passAccuracy\":73,\"ballHandle\":72,\"speedWithBall\":85,\"interiorDefense\":67,\"perimeterDefense\":79,\"steal\":54,\"block\":46,\"offensiveRebound\":46,\"defensiveRebound\":67,\"speed\":85,\"agility\":86,\"strength\":78,\"vertical\":85,\"stamina\":88,\"offensiveJudgment\":77,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":93,\"drivingLayup\":96,\"drivingDunk\":92,\"standingDunk\":68,\"postControl\":87,\"midRange\":89,\"threePoint\":92,\"freeThrow\":78,\"passAccuracy\":85,\"ballHandle\":84,\"speedWithBall\":92,\"interiorDefense\":78,\"perimeterDefense\":93,\"steal\":61,\"block\":51,\"offensiveRebound\":51,\"defensiveRebound\":77,\"speed\":92,\"agility\":93,\"strength\":84,\"vertical\":92,\"stamina\":95,\"offensiveJudgment\":95,\"defensiveJudgment\":93}},{\"identityId\":\"DRAFT-CUSTOM-26\",\"name\":\"孙衿臣\",\"position\":\"SG\",\"secondaryPosition\":\"PG\",\"heightCm\":198,\"weightKg\":98,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-26-v2.webp\",\"draftComparisonPlayerId\":\"nba:977\",\"draftComparisonPlayerName\":\"科比·布莱恩特\",\"values\":{\"closeShot\":82,\"drivingLayup\":82,\"drivingDunk\":86,\"standingDunk\":33,\"postControl\":59,\"midRange\":79,\"threePoint\":84,\"freeThrow\":80,\"passAccuracy\":81,\"ballHandle\":77,\"speedWithBall\":81,\"interiorDefense\":55,\"perimeterDefense\":82,\"steal\":59,\"block\":46,\"offensiveRebound\":42,\"defensiveRebound\":48,\"speed\":84,\"agility\":88,\"strength\":65,\"vertical\":84,\"stamina\":89,\"offensiveJudgment\":78,\"defensiveJudgment\":81},\"ceilings\":{\"closeShot\":94,\"drivingLayup\":96,\"drivingDunk\":93,\"standingDunk\":35,\"postControl\":67,\"midRange\":91,\"threePoint\":97,\"freeThrow\":92,\"passAccuracy\":93,\"ballHandle\":88,\"speedWithBall\":87,\"interiorDefense\":61,\"perimeterDefense\":95,\"steal\":66,\"block\":50,\"offensiveRebound\":46,\"defensiveRebound\":53,\"speed\":91,\"agility\":95,\"strength\":69,\"vertical\":90,\"stamina\":96,\"offensiveJudgment\":95,\"defensiveJudgment\":95}},{\"identityId\":\"DRAFT-CUSTOM-27\",\"name\":\"王奕骁\",\"position\":\"SF\",\"heightCm\":203,\"weightKg\":105,\"initialOverall\":75,\"potential\":95,\"portraitPath\":\"./custom-portraits/draft-custom-27-v2.webp\",\"draftComparisonPlayerId\":\"nba:224\",\"draftComparisonPlayerName\":\"埃迪·琼斯\",\"values\":{\"closeShot\":73,\"drivingLayup\":70,\"drivingDunk\":80,\"standingDunk\":45,\"postControl\":43,\"midRange\":71,\"threePoint\":80,\"freeThrow\":71,\"passAccuracy\":59,\"ballHandle\":68,\"speedWithBall\":76,\"interiorDefense\":53,\"perimeterDefense\":80,\"steal\":80,\"block\":47,\"offensiveRebound\":38,\"defensiveRebound\":41,\"speed\":77,\"agility\":86,\"strength\":59,\"vertical\":80,\"stamina\":83,\"offensiveJudgment\":70,\"defensiveJudgment\":72},\"ceilings\":{\"closeShot\":89,\"drivingLayup\":85,\"drivingDunk\":87,\"standingDunk\":52,\"postControl\":49,\"midRange\":87,\"threePoint\":99,\"freeThrow\":86,\"passAccuracy\":71,\"ballHandle\":83,\"speedWithBall\":83,\"interiorDefense\":63,\"perimeterDefense\":99,\"steal\":99,\"block\":54,\"offensiveRebound\":42,\"defensiveRebound\":47,\"speed\":83,\"agility\":93,\"strength\":63,\"vertical\":86,\"stamina\":93,\"offensiveJudgment\":91,\"defensiveJudgment\":93}},{\"identityId\":\"DRAFT-CUSTOM-28\",\"name\":\"卢神\",\"position\":\"SF\",\"secondaryPosition\":\"SG\",\"heightCm\":203,\"weightKg\":100,\"initialOverall\":78,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-28-v2.webp\",\"draftComparisonPlayerId\":\"nba:202331\",\"draftComparisonPlayerName\":\"保罗·乔治\",\"values\":{\"closeShot\":68,\"drivingLayup\":75,\"drivingDunk\":81,\"standingDunk\":59,\"postControl\":69,\"midRange\":69,\"threePoint\":72,\"freeThrow\":72,\"passAccuracy\":69,\"ballHandle\":75,\"speedWithBall\":77,\"interiorDefense\":69,\"perimeterDefense\":79,\"steal\":78,\"block\":51,\"offensiveRebound\":47,\"defensiveRebound\":67,\"speed\":77,\"agility\":88,\"strength\":66,\"vertical\":84,\"stamina\":87,\"offensiveJudgment\":73,\"defensiveJudgment\":74},\"ceilings\":{\"closeShot\":81,\"drivingLayup\":92,\"drivingDunk\":88,\"standingDunk\":63,\"postControl\":82,\"midRange\":83,\"threePoint\":87,\"freeThrow\":87,\"passAccuracy\":82,\"ballHandle\":90,\"speedWithBall\":83,\"interiorDefense\":83,\"perimeterDefense\":99,\"steal\":94,\"block\":59,\"offensiveRebound\":54,\"defensiveRebound\":80,\"speed\":83,\"agility\":95,\"strength\":71,\"vertical\":90,\"stamina\":97,\"offensiveJudgment\":93,\"defensiveJudgment\":95}},{\"identityId\":\"DRAFT-CUSTOM-29\",\"name\":\"陈平安\",\"position\":\"PG\",\"secondaryPosition\":\"C\",\"heightCm\":206,\"weightKg\":98,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-29-v2.webp\",\"draftComparisonPlayerId\":\"nba:77142\",\"draftComparisonPlayerName\":\"魔术师约翰逊\",\"values\":{\"closeShot\":80,\"drivingLayup\":77,\"drivingDunk\":67,\"standingDunk\":55,\"postControl\":77,\"midRange\":78,\"threePoint\":83,\"freeThrow\":77,\"passAccuracy\":83,\"ballHandle\":79,\"speedWithBall\":83,\"interiorDefense\":72,\"perimeterDefense\":73,\"steal\":64,\"block\":68,\"offensiveRebound\":68,\"defensiveRebound\":74,\"speed\":83,\"agility\":76,\"strength\":72,\"vertical\":79,\"stamina\":87,\"offensiveJudgment\":80,\"defensiveJudgment\":77},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":87,\"drivingDunk\":72,\"standingDunk\":58,\"postControl\":87,\"midRange\":89,\"threePoint\":95,\"freeThrow\":88,\"passAccuracy\":95,\"ballHandle\":90,\"speedWithBall\":89,\"interiorDefense\":82,\"perimeterDefense\":83,\"steal\":72,\"block\":77,\"offensiveRebound\":77,\"defensiveRebound\":84,\"speed\":89,\"agility\":82,\"strength\":77,\"vertical\":85,\"stamina\":94,\"offensiveJudgment\":95,\"defensiveJudgment\":88}},{\"identityId\":\"DRAFT-CUSTOM-30\",\"name\":\"侯俊民\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":196,\"weightKg\":96,\"initialOverall\":81,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-30-v2.webp\",\"draftComparisonPlayerId\":\"nba:201566\",\"draftComparisonPlayerName\":\"拉塞尔·威斯布鲁克\",\"values\":{\"closeShot\":66,\"drivingLayup\":84,\"drivingDunk\":87,\"standingDunk\":29,\"postControl\":64,\"midRange\":80,\"threePoint\":85,\"freeThrow\":78,\"passAccuracy\":73,\"ballHandle\":82,\"speedWithBall\":91,\"interiorDefense\":39,\"perimeterDefense\":72,\"steal\":62,\"block\":43,\"offensiveRebound\":55,\"defensiveRebound\":78,\"speed\":91,\"agility\":83,\"strength\":72,\"vertical\":89,\"stamina\":91,\"offensiveJudgment\":80,\"defensiveJudgment\":72},\"ceilings\":{\"closeShot\":76,\"drivingLayup\":98,\"drivingDunk\":94,\"standingDunk\":30,\"postControl\":73,\"midRange\":93,\"threePoint\":99,\"freeThrow\":91,\"passAccuracy\":85,\"ballHandle\":95,\"speedWithBall\":98,\"interiorDefense\":42,\"perimeterDefense\":83,\"steal\":71,\"block\":47,\"offensiveRebound\":62,\"defensiveRebound\":90,\"speed\":98,\"agility\":89,\"strength\":77,\"vertical\":96,\"stamina\":98,\"offensiveJudgment\":98,\"defensiveJudgment\":85}},{\"identityId\":\"DRAFT-CUSTOM-31\",\"name\":\"王昊\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":188,\"weightKg\":75,\"initialOverall\":72,\"potential\":86,\"portraitPath\":\"./custom-portraits/draft-custom-31-v1.webp\",\"draftComparisonPlayerId\":\"nba:201939\",\"draftComparisonPlayerName\":\"斯蒂芬·库里\",\"values\":{\"closeShot\":72,\"drivingLayup\":77,\"drivingDunk\":33,\"standingDunk\":25,\"postControl\":32,\"midRange\":74,\"threePoint\":78,\"freeThrow\":75,\"passAccuracy\":76,\"ballHandle\":77,\"speedWithBall\":79,\"interiorDefense\":28,\"perimeterDefense\":66,\"steal\":63,\"block\":34,\"offensiveRebound\":34,\"defensiveRebound\":45,\"speed\":79,\"agility\":73,\"strength\":39,\"vertical\":66,\"stamina\":83,\"offensiveJudgment\":74,\"defensiveJudgment\":68},\"ceilings\":{\"closeShot\":82,\"drivingLayup\":88,\"drivingDunk\":35,\"standingDunk\":25,\"postControl\":34,\"midRange\":85,\"threePoint\":90,\"freeThrow\":86,\"passAccuracy\":87,\"ballHandle\":88,\"speedWithBall\":85,\"interiorDefense\":29,\"perimeterDefense\":75,\"steal\":71,\"block\":36,\"offensiveRebound\":36,\"defensiveRebound\":50,\"speed\":85,\"agility\":78,\"strength\":42,\"vertical\":71,\"stamina\":89,\"offensiveJudgment\":89,\"defensiveJudgment\":79}},{\"identityId\":\"DRAFT-CUSTOM-32\",\"name\":\"胡轩\",\"position\":\"SF\",\"secondaryPosition\":\"SG\",\"heightCm\":202,\"weightKg\":105,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-32-v2.webp\",\"draftComparisonPlayerId\":\"nba:202691\",\"draftComparisonPlayerName\":\"克莱·汤普森\",\"values\":{\"closeShot\":75,\"drivingLayup\":79,\"drivingDunk\":69,\"standingDunk\":47,\"postControl\":67,\"midRange\":83,\"threePoint\":85,\"freeThrow\":79,\"passAccuracy\":80,\"ballHandle\":76,\"speedWithBall\":71,\"interiorDefense\":72,\"perimeterDefense\":81,\"steal\":62,\"block\":62,\"offensiveRebound\":48,\"defensiveRebound\":59,\"speed\":71,\"agility\":88,\"strength\":63,\"vertical\":71,\"stamina\":86,\"offensiveJudgment\":78,\"defensiveJudgment\":80},\"ceilings\":{\"closeShot\":86,\"drivingLayup\":91,\"drivingDunk\":74,\"standingDunk\":52,\"postControl\":76,\"midRange\":95,\"threePoint\":98,\"freeThrow\":90,\"passAccuracy\":92,\"ballHandle\":87,\"speedWithBall\":76,\"interiorDefense\":82,\"perimeterDefense\":93,\"steal\":70,\"block\":70,\"offensiveRebound\":53,\"defensiveRebound\":66,\"speed\":76,\"agility\":95,\"strength\":67,\"vertical\":76,\"stamina\":93,\"offensiveJudgment\":93,\"defensiveJudgment\":93}},{\"identityId\":\"DRAFT-CUSTOM-33\",\"name\":\"王晓坤\",\"position\":\"PF\",\"heightCm\":206,\"weightKg\":102,\"initialOverall\":74,\"potential\":91,\"portraitPath\":\"./custom-portraits/draft-custom-33-v1.webp\",\"values\":{\"closeShot\":62,\"drivingLayup\":50,\"drivingDunk\":69,\"standingDunk\":47,\"postControl\":44,\"midRange\":57,\"threePoint\":80,\"freeThrow\":59,\"passAccuracy\":65,\"ballHandle\":46,\"speedWithBall\":70,\"interiorDefense\":79,\"perimeterDefense\":59,\"steal\":70,\"block\":66,\"offensiveRebound\":47,\"defensiveRebound\":70,\"speed\":71,\"agility\":73,\"strength\":80,\"vertical\":62,\"stamina\":83,\"offensiveJudgment\":67,\"defensiveJudgment\":79},\"ceilings\":{\"closeShot\":75,\"drivingLayup\":58,\"drivingDunk\":74,\"standingDunk\":55,\"postControl\":50,\"midRange\":68,\"threePoint\":99,\"freeThrow\":70,\"passAccuracy\":78,\"ballHandle\":53,\"speedWithBall\":75,\"interiorDefense\":97,\"perimeterDefense\":70,\"steal\":85,\"block\":80,\"offensiveRebound\":54,\"defensiveRebound\":85,\"speed\":76,\"agility\":78,\"strength\":90,\"vertical\":66,\"stamina\":93,\"offensiveJudgment\":86,\"defensiveJudgment\":99}},{\"identityId\":\"DRAFT-CUSTOM-34\",\"name\":\"蒋璇\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":198,\"weightKg\":100,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-34-v2.webp\",\"draftComparisonPlayerId\":\"nba:56\",\"draftComparisonPlayerName\":\"加里·佩顿\",\"values\":{\"closeShot\":77,\"drivingLayup\":83,\"drivingDunk\":46,\"standingDunk\":32,\"postControl\":63,\"midRange\":75,\"threePoint\":74,\"freeThrow\":70,\"passAccuracy\":87,\"ballHandle\":81,\"speedWithBall\":88,\"interiorDefense\":59,\"perimeterDefense\":87,\"steal\":87,\"block\":42,\"offensiveRebound\":47,\"defensiveRebound\":48,\"speed\":88,\"agility\":92,\"strength\":66,\"vertical\":74,\"stamina\":91,\"offensiveJudgment\":81,\"defensiveJudgment\":84},\"ceilings\":{\"closeShot\":88,\"drivingLayup\":95,\"drivingDunk\":50,\"standingDunk\":34,\"postControl\":71,\"midRange\":85,\"threePoint\":84,\"freeThrow\":79,\"passAccuracy\":99,\"ballHandle\":92,\"speedWithBall\":95,\"interiorDefense\":66,\"perimeterDefense\":99,\"steal\":99,\"block\":45,\"offensiveRebound\":52,\"defensiveRebound\":53,\"speed\":95,\"agility\":99,\"strength\":71,\"vertical\":79,\"stamina\":98,\"offensiveJudgment\":97,\"defensiveJudgment\":97}},{\"identityId\":\"DRAFT-CUSTOM-35\",\"name\":\"杜衡\",\"position\":\"SF\",\"secondaryPosition\":\"PF\",\"heightCm\":208,\"weightKg\":109,\"initialOverall\":80,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-35-v2.webp\",\"draftComparisonPlayerId\":\"nba:201142\",\"draftComparisonPlayerName\":\"凯文·杜兰特\",\"values\":{\"closeShot\":82,\"drivingLayup\":79,\"drivingDunk\":81,\"standingDunk\":61,\"postControl\":74,\"midRange\":82,\"threePoint\":77,\"freeThrow\":75,\"passAccuracy\":69,\"ballHandle\":74,\"speedWithBall\":77,\"interiorDefense\":63,\"perimeterDefense\":74,\"steal\":54,\"block\":60,\"offensiveRebound\":37,\"defensiveRebound\":62,\"speed\":77,\"agility\":83,\"strength\":64,\"vertical\":75,\"stamina\":88,\"offensiveJudgment\":74,\"defensiveJudgment\":73},\"ceilings\":{\"closeShot\":99,\"drivingLayup\":95,\"drivingDunk\":87,\"standingDunk\":65,\"postControl\":88,\"midRange\":99,\"threePoint\":92,\"freeThrow\":90,\"passAccuracy\":82,\"ballHandle\":88,\"speedWithBall\":83,\"interiorDefense\":74,\"perimeterDefense\":88,\"steal\":63,\"block\":70,\"offensiveRebound\":41,\"defensiveRebound\":73,\"speed\":83,\"agility\":89,\"strength\":68,\"vertical\":80,\"stamina\":98,\"offensiveJudgment\":94,\"defensiveJudgment\":89}},{\"identityId\":\"DRAFT-CUSTOM-37\",\"name\":\"张健\",\"position\":\"SF\",\"heightCm\":203,\"weightKg\":90,\"initialOverall\":80,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-37-v2.webp\",\"draftComparisonPlayerId\":\"nba:1629029\",\"draftComparisonPlayerName\":\"卢卡·东契奇\",\"values\":{\"closeShot\":83,\"drivingLayup\":82,\"drivingDunk\":70,\"standingDunk\":61,\"postControl\":75,\"midRange\":79,\"threePoint\":78,\"freeThrow\":67,\"passAccuracy\":83,\"ballHandle\":83,\"speedWithBall\":77,\"interiorDefense\":51,\"perimeterDefense\":52,\"steal\":58,\"block\":47,\"offensiveRebound\":34,\"defensiveRebound\":72,\"speed\":78,\"agility\":72,\"strength\":67,\"vertical\":74,\"stamina\":83,\"offensiveJudgment\":78,\"defensiveJudgment\":49},\"ceilings\":{\"closeShot\":97,\"drivingLayup\":96,\"drivingDunk\":75,\"standingDunk\":65,\"postControl\":87,\"midRange\":93,\"threePoint\":91,\"freeThrow\":78,\"passAccuracy\":98,\"ballHandle\":98,\"speedWithBall\":83,\"interiorDefense\":58,\"perimeterDefense\":59,\"steal\":66,\"block\":53,\"offensiveRebound\":36,\"defensiveRebound\":84,\"speed\":84,\"agility\":77,\"strength\":72,\"vertical\":79,\"stamina\":89,\"offensiveJudgment\":96,\"defensiveJudgment\":55}},{\"identityId\":\"DRAFT-CUSTOM-38\",\"name\":\"闫志鹏\",\"position\":\"C\",\"secondaryPosition\":\"PF\",\"heightCm\":229,\"weightKg\":125,\"initialOverall\":80,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-38-v2.webp\",\"values\":{\"closeShot\":76,\"drivingLayup\":58,\"drivingDunk\":68,\"standingDunk\":87,\"postControl\":71,\"midRange\":66,\"threePoint\":56,\"freeThrow\":71,\"passAccuracy\":62,\"ballHandle\":57,\"speedWithBall\":63,\"interiorDefense\":79,\"perimeterDefense\":69,\"steal\":66,\"block\":80,\"offensiveRebound\":79,\"defensiveRebound\":80,\"speed\":79,\"agility\":77,\"strength\":81,\"vertical\":85,\"stamina\":82,\"offensiveJudgment\":67,\"defensiveJudgment\":75},\"ceilings\":{\"closeShot\":94,\"drivingLayup\":70,\"drivingDunk\":73,\"standingDunk\":98,\"postControl\":87,\"midRange\":80,\"threePoint\":67,\"freeThrow\":87,\"passAccuracy\":75,\"ballHandle\":68,\"speedWithBall\":67,\"interiorDefense\":99,\"perimeterDefense\":85,\"steal\":81,\"block\":99,\"offensiveRebound\":98,\"defensiveRebound\":99,\"speed\":85,\"agility\":83,\"strength\":92,\"vertical\":93,\"stamina\":93,\"offensiveJudgment\":88,\"defensiveJudgment\":99}},{\"identityId\":\"DRAFT-CUSTOM-39\",\"name\":\"付善洋\",\"position\":\"SF\",\"secondaryPosition\":\"PF\",\"heightCm\":203,\"weightKg\":106,\"initialOverall\":81,\"potential\":98,\"portraitPath\":\"./custom-portraits/draft-custom-39-v2.webp\",\"values\":{\"closeShot\":41,\"drivingLayup\":40,\"drivingDunk\":45,\"standingDunk\":41,\"postControl\":36,\"midRange\":36,\"threePoint\":31,\"freeThrow\":47,\"passAccuracy\":85,\"ballHandle\":74,\"speedWithBall\":73,\"interiorDefense\":85,\"perimeterDefense\":85,\"steal\":85,\"block\":85,\"offensiveRebound\":61,\"defensiveRebound\":68,\"speed\":87,\"agility\":89,\"strength\":84,\"vertical\":86,\"stamina\":90,\"offensiveJudgment\":78,\"defensiveJudgment\":83},\"ceilings\":{\"closeShot\":45,\"drivingLayup\":43,\"drivingDunk\":50,\"standingDunk\":45,\"postControl\":38,\"midRange\":38,\"threePoint\":32,\"freeThrow\":52,\"passAccuracy\":98,\"ballHandle\":85,\"speedWithBall\":78,\"interiorDefense\":98,\"perimeterDefense\":98,\"steal\":98,\"block\":98,\"offensiveRebound\":69,\"defensiveRebound\":78,\"speed\":94,\"agility\":96,\"strength\":91,\"vertical\":93,\"stamina\":97,\"offensiveJudgment\":95,\"defensiveJudgment\":98}},{\"identityId\":\"DRAFT-CUSTOM-42\",\"name\":\"杨志平\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":191,\"weightKg\":78,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-42-v2.webp\",\"draftComparisonPlayerId\":\"nba:201939\",\"draftComparisonPlayerName\":\"斯蒂芬·库里\",\"values\":{\"closeShot\":79,\"drivingLayup\":84,\"drivingDunk\":42,\"standingDunk\":35,\"postControl\":41,\"midRange\":82,\"threePoint\":86,\"freeThrow\":80,\"passAccuracy\":83,\"ballHandle\":86,\"speedWithBall\":87,\"interiorDefense\":38,\"perimeterDefense\":74,\"steal\":70,\"block\":43,\"offensiveRebound\":44,\"defensiveRebound\":54,\"speed\":87,\"agility\":84,\"strength\":48,\"vertical\":75,\"stamina\":91,\"offensiveJudgment\":82,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":97,\"drivingDunk\":46,\"standingDunk\":37,\"postControl\":45,\"midRange\":94,\"threePoint\":99,\"freeThrow\":92,\"passAccuracy\":96,\"ballHandle\":99,\"speedWithBall\":94,\"interiorDefense\":41,\"perimeterDefense\":85,\"steal\":80,\"block\":47,\"offensiveRebound\":48,\"defensiveRebound\":60,\"speed\":94,\"agility\":91,\"strength\":53,\"vertical\":81,\"stamina\":98,\"offensiveJudgment\":98,\"defensiveJudgment\":88}},{\"identityId\":\"DRAFT-CUSTOM-43\",\"name\":\"彭凯\",\"position\":\"SF\",\"heightCm\":203,\"weightKg\":100,\"initialOverall\":80,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-43-v2.webp\",\"draftComparisonPlayerId\":\"nba:2544\",\"draftComparisonPlayerName\":\"勒布朗·詹姆斯\",\"values\":{\"closeShot\":78,\"drivingLayup\":77,\"drivingDunk\":86,\"standingDunk\":54,\"postControl\":64,\"midRange\":74,\"threePoint\":78,\"freeThrow\":68,\"passAccuracy\":67,\"ballHandle\":64,\"speedWithBall\":85,\"interiorDefense\":67,\"perimeterDefense\":78,\"steal\":53,\"block\":45,\"offensiveRebound\":45,\"defensiveRebound\":66,\"speed\":86,\"agility\":87,\"strength\":82,\"vertical\":85,\"stamina\":87,\"offensiveJudgment\":76,\"defensiveJudgment\":74},\"ceilings\":{\"closeShot\":94,\"drivingLayup\":96,\"drivingDunk\":93,\"standingDunk\":57,\"postControl\":76,\"midRange\":89,\"threePoint\":95,\"freeThrow\":81,\"passAccuracy\":80,\"ballHandle\":76,\"speedWithBall\":92,\"interiorDefense\":79,\"perimeterDefense\":94,\"steal\":61,\"block\":51,\"offensiveRebound\":51,\"defensiveRebound\":78,\"speed\":93,\"agility\":94,\"strength\":90,\"vertical\":92,\"stamina\":97,\"offensiveJudgment\":97,\"defensiveJudgment\":94}},{\"identityId\":\"DRAFT-CUSTOM-44\",\"name\":\"壹杰\",\"position\":\"SF\",\"secondaryPosition\":\"SG\",\"heightCm\":201,\"weightKg\":102,\"initialOverall\":76,\"potential\":96,\"portraitPath\":\"./custom-portraits/draft-custom-44-v2.webp\",\"draftComparisonPlayerId\":\"nba:202331\",\"draftComparisonPlayerName\":\"保罗·乔治\",\"values\":{\"closeShot\":65,\"drivingLayup\":74,\"drivingDunk\":78,\"standingDunk\":53,\"postControl\":65,\"midRange\":66,\"threePoint\":73,\"freeThrow\":69,\"passAccuracy\":65,\"ballHandle\":71,\"speedWithBall\":74,\"interiorDefense\":66,\"perimeterDefense\":80,\"steal\":73,\"block\":44,\"offensiveRebound\":39,\"defensiveRebound\":63,\"speed\":75,\"agility\":87,\"strength\":62,\"vertical\":82,\"stamina\":86,\"offensiveJudgment\":70,\"defensiveJudgment\":75},\"ceilings\":{\"closeShot\":78,\"drivingLayup\":90,\"drivingDunk\":85,\"standingDunk\":56,\"postControl\":79,\"midRange\":80,\"threePoint\":89,\"freeThrow\":84,\"passAccuracy\":79,\"ballHandle\":86,\"speedWithBall\":80,\"interiorDefense\":80,\"perimeterDefense\":99,\"steal\":89,\"block\":51,\"offensiveRebound\":44,\"defensiveRebound\":76,\"speed\":80,\"agility\":94,\"strength\":66,\"vertical\":88,\"stamina\":97,\"offensiveJudgment\":91,\"defensiveJudgment\":98}},{\"identityId\":\"DRAFT-CUSTOM-45\",\"name\":\"宁晨睁\",\"position\":\"PG\",\"secondaryPosition\":\"SG\",\"heightCm\":188,\"weightKg\":84,\"initialOverall\":82,\"potential\":99,\"portraitPath\":\"./custom-portraits/draft-custom-45-v2.webp\",\"draftComparisonPlayerId\":\"nba:201939\",\"draftComparisonPlayerName\":\"斯蒂芬·库里\",\"values\":{\"closeShot\":79,\"drivingLayup\":84,\"drivingDunk\":41,\"standingDunk\":34,\"postControl\":41,\"midRange\":82,\"threePoint\":86,\"freeThrow\":83,\"passAccuracy\":83,\"ballHandle\":84,\"speedWithBall\":90,\"interiorDefense\":37,\"perimeterDefense\":74,\"steal\":70,\"block\":42,\"offensiveRebound\":43,\"defensiveRebound\":54,\"speed\":87,\"agility\":84,\"strength\":53,\"vertical\":75,\"stamina\":91,\"offensiveJudgment\":82,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":91,\"drivingLayup\":97,\"drivingDunk\":45,\"standingDunk\":36,\"postControl\":44,\"midRange\":94,\"threePoint\":99,\"freeThrow\":96,\"passAccuracy\":96,\"ballHandle\":97,\"speedWithBall\":97,\"interiorDefense\":40,\"perimeterDefense\":85,\"steal\":80,\"block\":46,\"offensiveRebound\":47,\"defensiveRebound\":60,\"speed\":94,\"agility\":90,\"strength\":56,\"vertical\":81,\"stamina\":98,\"offensiveJudgment\":98,\"defensiveJudgment\":88}},{\"identityId\":\"DRAFT-CUSTOM-46\",\"name\":\"沈文桐\",\"position\":\"SF\",\"secondaryPosition\":\"SG\",\"heightCm\":203,\"weightKg\":108,\"initialOverall\":82,\"potential\":97,\"portraitPath\":\"./custom-portraits/draft-custom-46-v1.webp\",\"draftComparisonPlayerId\":\"nba:1503\",\"draftComparisonPlayerName\":\"特雷西·麦克格雷迪\",\"values\":{\"closeShot\":80,\"drivingLayup\":82,\"drivingDunk\":88,\"standingDunk\":71,\"postControl\":66,\"midRange\":82,\"threePoint\":80,\"freeThrow\":71,\"passAccuracy\":73,\"ballHandle\":79,\"speedWithBall\":80,\"interiorDefense\":59,\"perimeterDefense\":73,\"steal\":55,\"block\":44,\"offensiveRebound\":33,\"defensiveRebound\":54,\"speed\":85,\"agility\":77,\"strength\":65,\"vertical\":90,\"stamina\":90,\"offensiveJudgment\":78,\"defensiveJudgment\":76},\"ceilings\":{\"closeShot\":93,\"drivingLayup\":94,\"drivingDunk\":95,\"standingDunk\":76,\"postControl\":75,\"midRange\":95,\"threePoint\":92,\"freeThrow\":81,\"passAccuracy\":83,\"ballHandle\":91,\"speedWithBall\":86,\"interiorDefense\":67,\"perimeterDefense\":83,\"steal\":62,\"block\":48,\"offensiveRebound\":35,\"defensiveRebound\":61,\"speed\":92,\"agility\":83,\"strength\":69,\"vertical\":97,\"stamina\":97,\"offensiveJudgment\":94,\"defensiveJudgment\":89}}]");
	d["playerNationalities"] = JSON.parse("{\"schemaVersion\":1,\"version\":\"player-nationalities-2026-11-13-v1\",\"asOf\":\"2026-11-13\",\"selectionRule\":\"USA_FIRST_WITH_USER_CONFIRMED_EXCEPTIONS\",\"countries\":{\"ARG\":\"阿根廷\",\"AUS\":\"澳大利亚\",\"AUT\":\"奥地利\",\"BEL\":\"比利时\",\"BHS\":\"巴哈马\",\"BIH\":\"波黑\",\"BRA\":\"巴西\",\"CAN\":\"加拿大\",\"CHE\":\"瑞士\",\"CHN\":\"中国\",\"CMR\":\"喀麦隆\",\"COD\":\"刚果（金）\",\"CZE\":\"捷克\",\"DEU\":\"德国\",\"DOM\":\"多米尼加\",\"ESP\":\"西班牙\",\"EST\":\"爱沙尼亚\",\"FIN\":\"芬兰\",\"FRA\":\"法国\",\"GBR\":\"英国\",\"GEO\":\"格鲁吉亚\",\"GHA\":\"加纳\",\"GIN\":\"几内亚\",\"GRC\":\"希腊\",\"HRV\":\"克罗地亚\",\"HTI\":\"海地\",\"IRN\":\"伊朗\",\"ISR\":\"以色列\",\"ITA\":\"意大利\",\"JAM\":\"牙买加\",\"JPN\":\"日本\",\"LCA\":\"圣卢西亚\",\"LTU\":\"立陶宛\",\"LVA\":\"拉脱维亚\",\"MEX\":\"墨西哥\",\"MLI\":\"马里\",\"MNE\":\"黑山\",\"NGA\":\"尼日利亚\",\"NIC\":\"尼加拉瓜\",\"NLD\":\"荷兰\",\"NZL\":\"新西兰\",\"POL\":\"波兰\",\"PRT\":\"葡萄牙\",\"ROU\":\"罗马尼亚\",\"RUS\":\"俄罗斯\",\"SEN\":\"塞内加尔\",\"SRB\":\"塞尔维亚\",\"SSD\":\"南苏丹\",\"SVN\":\"斯洛文尼亚\",\"SWE\":\"瑞典\",\"TGO\":\"多哥\",\"TTO\":\"特立尼达和多巴哥\",\"TUR\":\"土耳其\",\"UKR\":\"乌克兰\",\"USA\":\"美国\",\"VEN\":\"委内瑞拉\",\"VGB\":\"英属维尔京群岛\"},\"nationalities\":{\"aba:bob-netolicky\":\"USA\",\"draft2026:jack-kayil\":\"DEU\",\"draft2026:lajae-jones\":\"USA\",\"draft2026:malique-lewis\":\"TTO\",\"draft2026:narcisse-ngoy\":\"FRA\",\"draft2026:richie-saunders\":\"USA\",\"draft2026:trey-kaufman-renn\":\"USA\",\"draft2026:tyler-nickel\":\"USA\",\"draft2026:vsevolod-ishchenko\":\"RUS\",\"fiba:181274\":\"CHN\",\"nba:1000\":\"USA\",\"nba:1002\":\"USA\",\"nba:100263\":\"USA\",\"nba:1005\":\"USA\",\"nba:1006\":\"USA\",\"nba:101\":\"USA\",\"nba:101106\":\"AUS\",\"nba:101108\":\"USA\",\"nba:101112\":\"USA\",\"nba:101114\":\"USA\",\"nba:101115\":\"USA\",\"nba:101120\":\"USA\",\"nba:101121\":\"USA\",\"nba:101122\":\"USA\",\"nba:101124\":\"USA\",\"nba:101126\":\"USA\",\"nba:101128\":\"DOM\",\"nba:101129\":\"USA\",\"nba:101130\":\"FRA\",\"nba:101131\":\"USA\",\"nba:101133\":\"FRA\",\"nba:101134\":\"USA\",\"nba:101142\":\"FRA\",\"nba:101143\":\"USA\",\"nba:101144\":\"USA\",\"nba:101145\":\"USA\",\"nba:101154\":\"USA\",\"nba:101155\":\"USA\",\"nba:101158\":\"USA\",\"nba:101160\":\"USA\",\"nba:101177\":\"ARG\",\"nba:101194\":\"USA\",\"nba:101209\":\"USA\",\"nba:101214\":\"USA\",\"nba:101235\":\"USA\",\"nba:101236\":\"USA\",\"nba:101249\":\"USA\",\"nba:1023\":\"USA\",\"nba:1032\":\"USA\",\"nba:1037\":\"HRV\",\"nba:1038\":\"USA\",\"nba:104\":\"USA\",\"nba:105\":\"USA\",\"nba:1063\":\"USA\",\"nba:1068\":\"USA\",\"nba:107\":\"USA\",\"nba:1073\":\"USA\",\"nba:1088\":\"USA\",\"nba:109\":\"USA\",\"nba:1091\":\"CAN\",\"nba:1106\":\"USA\",\"nba:111\":\"USA\",\"nba:1110\":\"USA\",\"nba:1112\":\"USA\",\"nba:1114\":\"USA\",\"nba:1122\":\"USA\",\"nba:1125\":\"USA\",\"nba:1128\":\"USA\",\"nba:1134\":\"USA\",\"nba:116\":\"USA\",\"nba:117\":\"USA\",\"nba:120\":\"USA\",\"nba:121\":\"USA\",\"nba:123\":\"USA\",\"nba:124\":\"SRB\",\"nba:128\":\"USA\",\"nba:133\":\"USA\",\"nba:134\":\"USA\",\"nba:136\":\"USA\",\"nba:1365\":\"USA\",\"nba:137\":\"USA\",\"nba:138\":\"USA\",\"nba:1380\":\"USA\",\"nba:1381\":\"USA\",\"nba:140\":\"USA\",\"nba:1425\":\"USA\",\"nba:1442\":\"SRB\",\"nba:1444\":\"USA\",\"nba:1449\":\"USA\",\"nba:145\":\"USA\",\"nba:1450\":\"USA\",\"nba:1453\":\"USA\",\"nba:1456\":\"USA\",\"nba:146\":\"USA\",\"nba:1460\":\"USA\",\"nba:1472\":\"USA\",\"nba:1474\":\"USA\",\"nba:1477\":\"USA\",\"nba:1479\":\"USA\",\"nba:1495\":\"USA\",\"nba:1496\":\"USA\",\"nba:1497\":\"USA\",\"nba:1498\":\"USA\",\"nba:15\":\"USA\",\"nba:1501\":\"USA\",\"nba:1502\":\"USA\",\"nba:1503\":\"USA\",\"nba:1505\":\"FRA\",\"nba:1507\":\"USA\",\"nba:1508\":\"USA\",\"nba:1510\":\"USA\",\"nba:1513\":\"USA\",\"nba:1515\":\"USA\",\"nba:1517\":\"USA\",\"nba:1519\":\"USA\",\"nba:1521\":\"USA\",\"nba:1522\":\"USA\",\"nba:1531\":\"USA\",\"nba:1533\":\"USA\",\"nba:1536\":\"USA\",\"nba:1541\":\"USA\",\"nba:1542\":\"SRB\",\"nba:1548\":\"USA\",\"nba:1559\":\"USA\",\"nba:156\":\"USA\",\"nba:1563\":\"USA\",\"nba:1565\":\"USA\",\"nba:157\":\"USA\",\"nba:1577\":\"USA\",\"nba:1594\":\"USA\",\"nba:1601\":\"USA\",\"nba:1607\":\"USA\",\"nba:1622\":\"USA\",\"nba:1626145\":\"USA\",\"nba:1626156\":\"USA\",\"nba:1626157\":\"USA\",\"nba:1626161\":\"USA\",\"nba:1626162\":\"USA\",\"nba:1626164\":\"USA\",\"nba:1626166\":\"USA\",\"nba:1626167\":\"USA\",\"nba:1626168\":\"USA\",\"nba:1626171\":\"USA\",\"nba:1626172\":\"USA\",\"nba:1626181\":\"USA\",\"nba:1626192\":\"USA\",\"nba:1626204\":\"USA\",\"nba:1626209\":\"HRV\",\"nba:1626220\":\"USA\",\"nba:1626259\":\"USA\",\"nba:1627732\":\"USA\",\"nba:1627734\":\"USA\",\"nba:1627736\":\"USA\",\"nba:1627739\":\"USA\",\"nba:1627741\":\"BHS\",\"nba:1627742\":\"USA\",\"nba:1627745\":\"USA\",\"nba:1627746\":\"HTI\",\"nba:1627747\":\"USA\",\"nba:1627749\":\"USA\",\"nba:1627750\":\"CAN\",\"nba:1627751\":\"AUT\",\"nba:1627752\":\"USA\",\"nba:1627753\":\"CHN\",\"nba:1627759\":\"USA\",\"nba:1627777\":\"USA\",\"nba:1627780\":\"USA\",\"nba:1627783\":\"CMR\",\"nba:1627823\":\"ESP\",\"nba:1627824\":\"FRA\",\"nba:1627826\":\"HRV\",\"nba:1627827\":\"USA\",\"nba:1627832\":\"USA\",\"nba:1627879\":\"ARG\",\"nba:1627884\":\"USA\",\"nba:1627936\":\"USA\",\"nba:1628365\":\"USA\",\"nba:1628366\":\"USA\",\"nba:1628368\":\"USA\",\"nba:1628369\":\"USA\",\"nba:1628370\":\"USA\",\"nba:1628371\":\"USA\",\"nba:1628374\":\"FIN\",\"nba:1628378\":\"USA\",\"nba:1628379\":\"USA\",\"nba:1628380\":\"USA\",\"nba:1628381\":\"USA\",\"nba:1628384\":\"GBR\",\"nba:1628386\":\"USA\",\"nba:1628389\":\"USA\",\"nba:1628392\":\"USA\",\"nba:1628396\":\"USA\",\"nba:1628398\":\"USA\",\"nba:1628401\":\"USA\",\"nba:1628404\":\"USA\",\"nba:1628415\":\"CAN\",\"nba:1628418\":\"USA\",\"nba:1628420\":\"USA\",\"nba:1628436\":\"USA\",\"nba:1628449\":\"LCA\",\"nba:1628467\":\"DEU\",\"nba:1628502\":\"USA\",\"nba:1628960\":\"USA\",\"nba:1628963\":\"USA\",\"nba:1628964\":\"USA\",\"nba:1628969\":\"USA\",\"nba:1628970\":\"USA\",\"nba:1628971\":\"USA\",\"nba:1628973\":\"USA\",\"nba:1628975\":\"USA\",\"nba:1628976\":\"USA\",\"nba:1628978\":\"USA\",\"nba:1628983\":\"CAN\",\"nba:1628988\":\"USA\",\"nba:1628989\":\"USA\",\"nba:1628991\":\"USA\",\"nba:1628997\":\"USA\",\"nba:1628998\":\"USA\",\"nba:1629001\":\"USA\",\"nba:1629004\":\"UKR\",\"nba:1629006\":\"USA\",\"nba:1629008\":\"USA\",\"nba:1629011\":\"USA\",\"nba:1629012\":\"USA\",\"nba:1629013\":\"USA\",\"nba:1629014\":\"USA\",\"nba:1629018\":\"USA\",\"nba:1629020\":\"USA\",\"nba:1629021\":\"DEU\",\"nba:1629022\":\"USA\",\"nba:1629023\":\"USA\",\"nba:1629026\":\"USA\",\"nba:1629027\":\"USA\",\"nba:1629028\":\"BHS\",\"nba:1629029\":\"SVN\",\"nba:1629048\":\"GEO\",\"nba:1629057\":\"USA\",\"nba:1629060\":\"JPN\",\"nba:1629098\":\"AUS\",\"nba:1629111\":\"AUS\",\"nba:1629117\":\"USA\",\"nba:1629130\":\"USA\",\"nba:1629162\":\"USA\",\"nba:1629216\":\"USA\",\"nba:1629232\":\"USA\",\"nba:1629234\":\"USA\",\"nba:1629308\":\"USA\",\"nba:1629312\":\"USA\",\"nba:1629599\":\"USA\",\"nba:1629605\":\"SEN\",\"nba:1629606\":\"USA\",\"nba:1629610\":\"USA\",\"nba:1629611\":\"USA\",\"nba:1629614\":\"CAN\",\"nba:1629618\":\"USA\",\"nba:1629620\":\"USA\",\"nba:1629622\":\"USA\",\"nba:1629627\":\"USA\",\"nba:1629628\":\"CAN\",\"nba:1629629\":\"USA\",\"nba:1629630\":\"USA\",\"nba:1629631\":\"USA\",\"nba:1629632\":\"USA\",\"nba:1629634\":\"USA\",\"nba:1629636\":\"USA\",\"nba:1629637\":\"USA\",\"nba:1629638\":\"CAN\",\"nba:1629639\":\"USA\",\"nba:1629640\":\"USA\",\"nba:1629645\":\"USA\",\"nba:1629646\":\"NGA\",\"nba:1629651\":\"USA\",\"nba:1629652\":\"CAN\",\"nba:1629655\":\"USA\",\"nba:1629656\":\"USA\",\"nba:1629660\":\"USA\",\"nba:1629661\":\"USA\",\"nba:1629673\":\"USA\",\"nba:1629674\":\"PRT\",\"nba:1629675\":\"USA\",\"nba:1629680\":\"USA\",\"nba:1629684\":\"USA\",\"nba:1629716\":\"USA\",\"nba:1629723\":\"USA\",\"nba:1629726\":\"USA\",\"nba:1629731\":\"USA\",\"nba:1629750\":\"USA\",\"nba:1630162\":\"USA\",\"nba:1630163\":\"USA\",\"nba:1630164\":\"USA\",\"nba:1630165\":\"USA\",\"nba:1630166\":\"ISR\",\"nba:1630167\":\"USA\",\"nba:1630168\":\"USA\",\"nba:1630169\":\"USA\",\"nba:1630170\":\"USA\",\"nba:1630171\":\"USA\",\"nba:1630172\":\"USA\",\"nba:1630173\":\"NGA\",\"nba:1630174\":\"USA\",\"nba:1630175\":\"USA\",\"nba:1630178\":\"USA\",\"nba:1630180\":\"USA\",\"nba:1630182\":\"AUS\",\"nba:1630183\":\"USA\",\"nba:1630188\":\"USA\",\"nba:1630191\":\"USA\",\"nba:1630192\":\"USA\",\"nba:1630193\":\"USA\",\"nba:1630194\":\"USA\",\"nba:1630198\":\"USA\",\"nba:1630200\":\"USA\",\"nba:1630202\":\"USA\",\"nba:1630208\":\"JAM\",\"nba:1630209\":\"TUR\",\"nba:1630214\":\"USA\",\"nba:1630217\":\"USA\",\"nba:1630222\":\"USA\",\"nba:1630224\":\"USA\",\"nba:1630228\":\"COD\",\"nba:1630230\":\"USA\",\"nba:1630241\":\"USA\",\"nba:1630245\":\"USA\",\"nba:1630249\":\"CZE\",\"nba:1630256\":\"USA\",\"nba:1630259\":\"USA\",\"nba:1630264\":\"USA\",\"nba:1630284\":\"USA\",\"nba:1630285\":\"USA\",\"nba:1630311\":\"USA\",\"nba:1630314\":\"USA\",\"nba:1630322\":\"USA\",\"nba:1630346\":\"USA\",\"nba:1630526\":\"USA\",\"nba:1630529\":\"USA\",\"nba:1630530\":\"USA\",\"nba:1630532\":\"DEU\",\"nba:1630533\":\"USA\",\"nba:1630534\":\"USA\",\"nba:1630536\":\"USA\",\"nba:1630538\":\"USA\",\"nba:1630540\":\"USA\",\"nba:1630541\":\"USA\",\"nba:1630542\":\"USA\",\"nba:1630543\":\"USA\",\"nba:1630544\":\"USA\",\"nba:1630545\":\"USA\",\"nba:1630548\":\"USA\",\"nba:1630549\":\"USA\",\"nba:1630551\":\"USA\",\"nba:1630552\":\"USA\",\"nba:1630557\":\"USA\",\"nba:1630558\":\"USA\",\"nba:1630559\":\"USA\",\"nba:1630560\":\"USA\",\"nba:1630562\":\"USA\",\"nba:1630564\":\"USA\",\"nba:1630567\":\"USA\",\"nba:1630568\":\"USA\",\"nba:1630570\":\"USA\",\"nba:1630572\":\"USA\",\"nba:1630573\":\"USA\",\"nba:1630574\":\"DEU\",\"nba:1630577\":\"USA\",\"nba:1630578\":\"TUR\",\"nba:1630579\":\"USA\",\"nba:1630581\":\"AUS\",\"nba:1630583\":\"ESP\",\"nba:1630587\":\"USA\",\"nba:1630590\":\"USA\",\"nba:1630591\":\"USA\",\"nba:1630592\":\"USA\",\"nba:1630595\":\"USA\",\"nba:1630596\":\"USA\",\"nba:1630598\":\"USA\",\"nba:1630604\":\"USA\",\"nba:1630606\":\"USA\",\"nba:1630608\":\"FRA\",\"nba:1630610\":\"USA\",\"nba:1630611\":\"BRA\",\"nba:1630618\":\"USA\",\"nba:1630619\":\"GIN\",\"nba:1630623\":\"USA\",\"nba:1630625\":\"CAN\",\"nba:1630631\":\"USA\",\"nba:1630639\":\"CAN\",\"nba:1630643\":\"USA\",\"nba:1630644\":\"USA\",\"nba:1630649\":\"USA\",\"nba:1630658\":\"USA\",\"nba:1630692\":\"USA\",\"nba:1630695\":\"USA\",\"nba:1630696\":\"USA\",\"nba:1630699\":\"USA\",\"nba:1630700\":\"AUS\",\"nba:1630702\":\"USA\",\"nba:1630703\":\"USA\",\"nba:1630792\":\"USA\",\"nba:1630811\":\"USA\",\"nba:1630828\":\"GRC\",\"nba:1630846\":\"FRA\",\"nba:1630929\":\"EST\",\"nba:1631\":\"USA\",\"nba:1631093\":\"USA\",\"nba:1631094\":\"USA\",\"nba:1631095\":\"USA\",\"nba:1631096\":\"USA\",\"nba:1631097\":\"CAN\",\"nba:1631099\":\"USA\",\"nba:1631101\":\"CAN\",\"nba:1631102\":\"USA\",\"nba:1631103\":\"USA\",\"nba:1631104\":\"USA\",\"nba:1631105\":\"USA\",\"nba:1631106\":\"USA\",\"nba:1631107\":\"SRB\",\"nba:1631108\":\"USA\",\"nba:1631109\":\"USA\",\"nba:1631110\":\"USA\",\"nba:1631111\":\"USA\",\"nba:1631114\":\"USA\",\"nba:1631115\":\"USA\",\"nba:1631116\":\"USA\",\"nba:1631117\":\"USA\",\"nba:1631119\":\"USA\",\"nba:1631120\":\"USA\",\"nba:1631121\":\"USA\",\"nba:1631123\":\"USA\",\"nba:1631124\":\"USA\",\"nba:1631126\":\"USA\",\"nba:1631127\":\"USA\",\"nba:1631128\":\"USA\",\"nba:1631131\":\"COD\",\"nba:1631132\":\"CMR\",\"nba:1631133\":\"USA\",\"nba:1631157\":\"USA\",\"nba:1631159\":\"CAN\",\"nba:1631165\":\"USA\",\"nba:1631166\":\"USA\",\"nba:1631167\":\"USA\",\"nba:1631169\":\"USA\",\"nba:1631170\":\"USA\",\"nba:1631172\":\"FRA\",\"nba:1631173\":\"USA\",\"nba:1631197\":\"USA\",\"nba:1631199\":\"USA\",\"nba:1631200\":\"USA\",\"nba:1631204\":\"USA\",\"nba:1631205\":\"USA\",\"nba:1631207\":\"USA\",\"nba:1631209\":\"USA\",\"nba:1631210\":\"USA\",\"nba:1631211\":\"USA\",\"nba:1631212\":\"USA\",\"nba:1631213\":\"USA\",\"nba:1631215\":\"SEN\",\"nba:1631216\":\"CAN\",\"nba:1631217\":\"FRA\",\"nba:1631218\":\"USA\",\"nba:1631219\":\"USA\",\"nba:1631221\":\"USA\",\"nba:1631222\":\"USA\",\"nba:1631223\":\"USA\",\"nba:1631230\":\"USA\",\"nba:1631232\":\"USA\",\"nba:1631241\":\"USA\",\"nba:1631243\":\"SEN\",\"nba:1631245\":\"USA\",\"nba:1631246\":\"USA\",\"nba:1631247\":\"AUS\",\"nba:1631248\":\"USA\",\"nba:1631250\":\"USA\",\"nba:1631255\":\"BIH\",\"nba:1631257\":\"USA\",\"nba:1631260\":\"USA\",\"nba:1631262\":\"USA\",\"nba:1631288\":\"USA\",\"nba:1631301\":\"USA\",\"nba:1631303\":\"USA\",\"nba:1631306\":\"USA\",\"nba:1631311\":\"USA\",\"nba:1631321\":\"FRA\",\"nba:1631323\":\"ITA\",\"nba:1631338\":\"USA\",\"nba:1631342\":\"USA\",\"nba:1631351\":\"USA\",\"nba:1631376\":\"UKR\",\"nba:1631386\":\"USA\",\"nba:1631451\":\"USA\",\"nba:1631457\":\"USA\",\"nba:1631466\":\"USA\",\"nba:164\":\"USA\",\"nba:1641705\":\"FRA\",\"nba:1641706\":\"USA\",\"nba:1641707\":\"USA\",\"nba:1641708\":\"USA\",\"nba:1641709\":\"USA\",\"nba:1641710\":\"USA\",\"nba:1641711\":\"USA\",\"nba:1641712\":\"FRA\",\"nba:1641713\":\"USA\",\"nba:1641715\":\"USA\",\"nba:1641716\":\"USA\",\"nba:1641717\":\"USA\",\"nba:1641718\":\"USA\",\"nba:1641721\":\"USA\",\"nba:1641722\":\"USA\",\"nba:1641723\":\"USA\",\"nba:1641724\":\"USA\",\"nba:1641725\":\"USA\",\"nba:1641726\":\"USA\",\"nba:1641727\":\"USA\",\"nba:1641729\":\"USA\",\"nba:1641730\":\"USA\",\"nba:1641731\":\"FRA\",\"nba:1641732\":\"USA\",\"nba:1641733\":\"USA\",\"nba:1641734\":\"USA\",\"nba:1641735\":\"USA\",\"nba:1641737\":\"NGA\",\"nba:1641738\":\"USA\",\"nba:1641739\":\"BEL\",\"nba:1641740\":\"USA\",\"nba:1641741\":\"USA\",\"nba:1641744\":\"CAN\",\"nba:1641745\":\"USA\",\"nba:1641747\":\"USA\",\"nba:1641748\":\"USA\",\"nba:1641749\":\"USA\",\"nba:1641750\":\"USA\",\"nba:1641751\":\"USA\",\"nba:1641752\":\"SWE\",\"nba:1641755\":\"USA\",\"nba:1641757\":\"USA\",\"nba:1641759\":\"USA\",\"nba:1641761\":\"USA\",\"nba:1641763\":\"USA\",\"nba:1641764\":\"USA\",\"nba:1641765\":\"CAN\",\"nba:1641766\":\"MLI\",\"nba:1641767\":\"USA\",\"nba:1641771\":\"USA\",\"nba:1641772\":\"USA\",\"nba:1641774\":\"SRB\",\"nba:1641775\":\"USA\",\"nba:1641780\":\"USA\",\"nba:1641783\":\"DEU\",\"nba:1641787\":\"GBR\",\"nba:1641788\":\"USA\",\"nba:1641790\":\"USA\",\"nba:1641793\":\"VGB\",\"nba:1641794\":\"USA\",\"nba:1641796\":\"SWE\",\"nba:1641798\":\"USA\",\"nba:1641800\":\"USA\",\"nba:1641806\":\"USA\",\"nba:1641807\":\"NIC\",\"nba:1641810\":\"USA\",\"nba:1641813\":\"USA\",\"nba:1641815\":\"USA\",\"nba:1641816\":\"USA\",\"nba:1641817\":\"USA\",\"nba:1641824\":\"USA\",\"nba:1641842\":\"USA\",\"nba:1641844\":\"BIH\",\"nba:1641847\":\"USA\",\"nba:1641851\":\"USA\",\"nba:1641854\":\"USA\",\"nba:1641857\":\"USA\",\"nba:1641868\":\"USA\",\"nba:1641869\":\"USA\",\"nba:1641877\":\"GHA\",\"nba:1641890\":\"USA\",\"nba:1641926\":\"USA\",\"nba:1641931\":\"TUR\",\"nba:1641936\":\"USA\",\"nba:1641970\":\"BRA\",\"nba:1641989\":\"USA\",\"nba:1641998\":\"USA\",\"nba:1642013\":\"USA\",\"nba:1642024\":\"USA\",\"nba:1642050\":\"CAN\",\"nba:1642066\":\"USA\",\"nba:1642258\":\"FRA\",\"nba:1642259\":\"FRA\",\"nba:1642260\":\"SRB\",\"nba:1642261\":\"USA\",\"nba:1642262\":\"USA\",\"nba:1642263\":\"USA\",\"nba:1642264\":\"USA\",\"nba:1642265\":\"USA\",\"nba:1642266\":\"USA\",\"nba:1642267\":\"USA\",\"nba:1642268\":\"USA\",\"nba:1642269\":\"USA\",\"nba:1642270\":\"USA\",\"nba:1642271\":\"USA\",\"nba:1642272\":\"USA\",\"nba:1642273\":\"CHE\",\"nba:1642274\":\"CMR\",\"nba:1642275\":\"FRA\",\"nba:1642276\":\"USA\",\"nba:1642277\":\"AUS\",\"nba:1642278\":\"USA\",\"nba:1642279\":\"CMR\",\"nba:1642280\":\"USA\",\"nba:1642281\":\"USA\",\"nba:1642282\":\"USA\",\"nba:1642284\":\"USA\",\"nba:1642285\":\"USA\",\"nba:1642345\":\"USA\",\"nba:1642346\":\"USA\",\"nba:1642347\":\"USA\",\"nba:1642348\":\"USA\",\"nba:1642349\":\"BEL\",\"nba:1642350\":\"USA\",\"nba:1642352\":\"USA\",\"nba:1642353\":\"USA\",\"nba:1642354\":\"USA\",\"nba:1642355\":\"USA\",\"nba:1642357\":\"DOM\",\"nba:1642358\":\"USA\",\"nba:1642359\":\"FRA\",\"nba:1642362\":\"USA\",\"nba:1642363\":\"USA\",\"nba:1642364\":\"USA\",\"nba:1642366\":\"NLD\",\"nba:1642367\":\"USA\",\"nba:1642368\":\"MLI\",\"nba:1642369\":\"USA\",\"nba:1642377\":\"USA\",\"nba:1642378\":\"USA\",\"nba:1642382\":\"USA\",\"nba:1642383\":\"USA\",\"nba:1642384\":\"USA\",\"nba:1642385\":\"CHN\",\"nba:1642389\":\"USA\",\"nba:1642391\":\"NGA\",\"nba:1642392\":\"USA\",\"nba:1642394\":\"ESP\",\"nba:1642396\":\"USA\",\"nba:1642399\":\"NLD\",\"nba:1642400\":\"NLD\",\"nba:1642402\":\"USA\",\"nba:1642403\":\"USA\",\"nba:1642404\":\"USA\",\"nba:1642419\":\"USA\",\"nba:1642434\":\"USA\",\"nba:1642439\":\"USA\",\"nba:1642443\":\"USA\",\"nba:1642449\":\"USA\",\"nba:1642450\":\"USA\",\"nba:1642461\":\"USA\",\"nba:1642468\":\"USA\",\"nba:1642481\":\"USA\",\"nba:1642484\":\"USA\",\"nba:1642490\":\"USA\",\"nba:1642502\":\"NLD\",\"nba:1642504\":\"USA\",\"nba:1642505\":\"AUS\",\"nba:1642530\":\"JPN\",\"nba:1642843\":\"USA\",\"nba:1642844\":\"USA\",\"nba:1642845\":\"USA\",\"nba:1642846\":\"USA\",\"nba:1642847\":\"USA\",\"nba:1642848\":\"USA\",\"nba:1642849\":\"FRA\",\"nba:1642850\":\"USA\",\"nba:1642851\":\"USA\",\"nba:1642852\":\"USA\",\"nba:1642853\":\"USA\",\"nba:1642854\":\"USA\",\"nba:1642855\":\"FRA\",\"nba:1642856\":\"RUS\",\"nba:1642857\":\"LTU\",\"nba:1642859\":\"USA\",\"nba:1642860\":\"CAN\",\"nba:1642862\":\"USA\",\"nba:1642863\":\"SSD\",\"nba:1642864\":\"ESP\",\"nba:1642865\":\"USA\",\"nba:1642866\":\"FRA\",\"nba:1642867\":\"USA\",\"nba:1642868\":\"USA\",\"nba:1642869\":\"FRA\",\"nba:1642870\":\"USA\",\"nba:1642873\":\"GBR\",\"nba:1642874\":\"USA\",\"nba:1642875\":\"FRA\",\"nba:1642876\":\"USA\",\"nba:1642877\":\"USA\",\"nba:1642878\":\"AUS\",\"nba:1642879\":\"ISR\",\"nba:1642880\":\"USA\",\"nba:1642881\":\"SRB\",\"nba:1642882\":\"USA\",\"nba:1642883\":\"USA\",\"nba:1642884\":\"RUS\",\"nba:1642885\":\"FRA\",\"nba:1642886\":\"USA\",\"nba:1642889\":\"USA\",\"nba:1642892\":\"USA\",\"nba:1642893\":\"AUS\",\"nba:1642905\":\"CHN\",\"nba:1642907\":\"USA\",\"nba:1642910\":\"USA\",\"nba:1642911\":\"AUS\",\"nba:1642912\":\"USA\",\"nba:1642914\":\"USA\",\"nba:1642917\":\"UKR\",\"nba:1642918\":\"USA\",\"nba:1642920\":\"USA\",\"nba:1642923\":\"USA\",\"nba:1642926\":\"USA\",\"nba:1642927\":\"USA\",\"nba:1642928\":\"USA\",\"nba:1642933\":\"USA\",\"nba:1642935\":\"USA\",\"nba:1642938\":\"USA\",\"nba:1642939\":\"USA\",\"nba:1642942\":\"USA\",\"nba:1642948\":\"CAN\",\"nba:1642949\":\"CHE\",\"nba:1642950\":\"AUS\",\"nba:1642951\":\"USA\",\"nba:1642954\":\"USA\",\"nba:1642955\":\"USA\",\"nba:1642959\":\"USA\",\"nba:1642962\":\"USA\",\"nba:1642964\":\"USA\",\"nba:1642967\":\"USA\",\"nba:1643007\":\"USA\",\"nba:1643016\":\"USA\",\"nba:1643018\":\"USA\",\"nba:1643024\":\"USA\",\"nba:1643047\":\"USA\",\"nba:1643052\":\"USA\",\"nba:1643060\":\"USA\",\"nba:1643070\":\"USA\",\"nba:1643093\":\"TGO\",\"nba:1643133\":\"USA\",\"nba:1643148\":\"USA\",\"nba:1643158\":\"DOM\",\"nba:1643257\":\"USA\",\"nba:1643394\":\"USA\",\"nba:1643407\":\"USA\",\"nba:1643408\":\"USA\",\"nba:1643409\":\"USA\",\"nba:1643410\":\"USA\",\"nba:1643411\":\"USA\",\"nba:1643412\":\"USA\",\"nba:1643413\":\"USA\",\"nba:1643414\":\"USA\",\"nba:1643415\":\"USA\",\"nba:1643416\":\"USA\",\"nba:1643417\":\"USA\",\"nba:1643418\":\"USA\",\"nba:1643419\":\"DEU\",\"nba:1643509\":\"USA\",\"nba:1643510\":\"MEX\",\"nba:1643512\":\"USA\",\"nba:1643515\":\"USA\",\"nba:1643516\":\"USA\",\"nba:1643517\":\"USA\",\"nba:1643519\":\"USA\",\"nba:1643520\":\"USA\",\"nba:1643530\":\"ESP\",\"nba:1643536\":\"USA\",\"nba:1643538\":\"USA\",\"nba:1643539\":\"EST\",\"nba:1643542\":\"USA\",\"nba:1643544\":\"USA\",\"nba:1643547\":\"ESP\",\"nba:1643548\":\"USA\",\"nba:1643551\":\"USA\",\"nba:1643552\":\"USA\",\"nba:1643553\":\"USA\",\"nba:1643555\":\"USA\",\"nba:1643558\":\"USA\",\"nba:1643564\":\"USA\",\"nba:1643567\":\"USA\",\"nba:1643568\":\"USA\",\"nba:1643570\":\"USA\",\"nba:1643572\":\"USA\",\"nba:1643573\":\"USA\",\"nba:1643575\":\"USA\",\"nba:1643576\":\"USA\",\"nba:1643588\":\"GBR\",\"nba:1643590\":\"NGA\",\"nba:1643591\":\"USA\",\"nba:1643592\":\"USA\",\"nba:1643593\":\"USA\",\"nba:1643595\":\"USA\",\"nba:1643614\":\"USA\",\"nba:1643620\":\"USA\",\"nba:1643621\":\"USA\",\"nba:1643624\":\"USA\",\"nba:1643627\":\"MLI\",\"nba:1643633\":\"USA\",\"nba:1643634\":\"USA\",\"nba:1643637\":\"USA\",\"nba:1643640\":\"USA\",\"nba:1643655\":\"USA\",\"nba:1643709\":\"USA\",\"nba:1643710\":\"USA\",\"nba:1643717\":\"USA\",\"nba:1643724\":\"USA\",\"nba:1643727\":\"USA\",\"nba:1643732\":\"USA\",\"nba:1643738\":\"USA\",\"nba:1643740\":\"USA\",\"nba:1643744\":\"USA\",\"nba:1643754\":\"DEU\",\"nba:1643758\":\"USA\",\"nba:1643761\":\"USA\",\"nba:1643778\":\"USA\",\"nba:1643792\":\"NLD\",\"nba:1643813\":\"USA\",\"nba:165\":\"USA\",\"nba:166\":\"USA\",\"nba:1667\":\"USA\",\"nba:1680\":\"USA\",\"nba:1683\":\"USA\",\"nba:17\":\"USA\",\"nba:170\":\"USA\",\"nba:1709\":\"NGA\",\"nba:1710\":\"USA\",\"nba:1711\":\"USA\",\"nba:1712\":\"USA\",\"nba:1713\":\"USA\",\"nba:1715\":\"USA\",\"nba:1716\":\"USA\",\"nba:1717\":\"DEU\",\"nba:1718\":\"USA\",\"nba:1719\":\"USA\",\"nba:1720\":\"USA\",\"nba:1724\":\"USA\",\"nba:1725\":\"SVN\",\"nba:1727\":\"USA\",\"nba:1728\":\"USA\",\"nba:173\":\"USA\",\"nba:1731\":\"USA\",\"nba:1732\":\"DOM\",\"nba:1733\":\"USA\",\"nba:1735\":\"GEO\",\"nba:1737\":\"USA\",\"nba:1738\":\"USA\",\"nba:174\":\"USA\",\"nba:1740\":\"USA\",\"nba:1742\":\"USA\",\"nba:1743\":\"HRV\",\"nba:1747\":\"USA\",\"nba:1749\":\"USA\",\"nba:175\":\"USA\",\"nba:1751\":\"USA\",\"nba:176\":\"USA\",\"nba:1761\":\"USA\",\"nba:1762\":\"USA\",\"nba:1763\":\"USA\",\"nba:1766\":\"USA\",\"nba:177\":\"USA\",\"nba:179\":\"USA\",\"nba:180\":\"USA\",\"nba:1800\":\"USA\",\"nba:1802\":\"USA\",\"nba:181\":\"USA\",\"nba:1847\":\"USA\",\"nba:185\":\"USA\",\"nba:1853\":\"USA\",\"nba:1863\":\"USA\",\"nba:187\":\"USA\",\"nba:1882\":\"USA\",\"nba:1883\":\"USA\",\"nba:1884\":\"USA\",\"nba:1885\":\"USA\",\"nba:1886\":\"USA\",\"nba:1887\":\"USA\",\"nba:1888\":\"USA\",\"nba:1889\":\"USA\",\"nba:1890\":\"USA\",\"nba:1891\":\"USA\",\"nba:1894\":\"USA\",\"nba:1897\":\"USA\",\"nba:1899\":\"USA\",\"nba:1901\":\"USA\",\"nba:1902\":\"USA\",\"nba:1904\":\"USA\",\"nba:1905\":\"RUS\",\"nba:1908\":\"USA\",\"nba:1909\":\"USA\",\"nba:1913\":\"USA\",\"nba:1915\":\"USA\",\"nba:1916\":\"USA\",\"nba:1917\":\"CHN\",\"nba:1919\":\"USA\",\"nba:192\":\"USA\",\"nba:1921\":\"HRV\",\"nba:1922\":\"NLD\",\"nba:1924\":\"USA\",\"nba:1928\":\"CAN\",\"nba:193\":\"USA\",\"nba:1934\":\"USA\",\"nba:1938\":\"ARG\",\"nba:194\":\"USA\",\"nba:1944\":\"USA\",\"nba:1952\":\"USA\",\"nba:1956\":\"USA\",\"nba:1960\":\"USA\",\"nba:197\":\"USA\",\"nba:198\":\"USA\",\"nba:199\":\"USA\",\"nba:2\":\"USA\",\"nba:200081\":\"USA\",\"nba:200745\":\"ITA\",\"nba:200746\":\"USA\",\"nba:200747\":\"USA\",\"nba:200749\":\"USA\",\"nba:200750\":\"USA\",\"nba:200752\":\"USA\",\"nba:200753\":\"USA\",\"nba:200755\":\"USA\",\"nba:200757\":\"CHE\",\"nba:200758\":\"USA\",\"nba:200760\":\"USA\",\"nba:200761\":\"USA\",\"nba:200764\":\"USA\",\"nba:200765\":\"USA\",\"nba:200768\":\"USA\",\"nba:200769\":\"USA\",\"nba:200772\":\"USA\",\"nba:200779\":\"USA\",\"nba:200780\":\"USA\",\"nba:200783\":\"USA\",\"nba:200784\":\"USA\",\"nba:200789\":\"USA\",\"nba:200794\":\"USA\",\"nba:200796\":\"USA\",\"nba:200797\":\"USA\",\"nba:200811\":\"USA\",\"nba:200817\":\"USA\",\"nba:200821\":\"FRA\",\"nba:200826\":\"USA\",\"nba:200839\":\"USA\",\"nba:201\":\"USA\",\"nba:201141\":\"USA\",\"nba:201142\":\"USA\",\"nba:201143\":\"DOM\",\"nba:201144\":\"USA\",\"nba:201145\":\"USA\",\"nba:201146\":\"CHN\",\"nba:201147\":\"USA\",\"nba:201149\":\"USA\",\"nba:201153\":\"USA\",\"nba:201154\":\"USA\",\"nba:201161\":\"USA\",\"nba:201162\":\"USA\",\"nba:201164\":\"ESP\",\"nba:201166\":\"USA\",\"nba:201168\":\"BRA\",\"nba:201169\":\"USA\",\"nba:201171\":\"USA\",\"nba:201172\":\"USA\",\"nba:201175\":\"USA\",\"nba:201178\":\"UKR\",\"nba:201180\":\"CHN\",\"nba:201187\":\"USA\",\"nba:201188\":\"ESP\",\"nba:201202\":\"CAN\",\"nba:201228\":\"USA\",\"nba:201238\":\"USA\",\"nba:201565\":\"USA\",\"nba:201566\":\"USA\",\"nba:201567\":\"USA\",\"nba:201569\":\"USA\",\"nba:201570\":\"USA\",\"nba:201572\":\"USA\",\"nba:201575\":\"USA\",\"nba:201578\":\"USA\",\"nba:201579\":\"USA\",\"nba:201580\":\"USA\",\"nba:201583\":\"USA\",\"nba:201586\":\"ESP\",\"nba:201587\":\"FRA\",\"nba:201588\":\"USA\",\"nba:201589\":\"USA\",\"nba:201590\":\"USA\",\"nba:201591\":\"USA\",\"nba:201596\":\"USA\",\"nba:201599\":\"USA\",\"nba:201600\":\"TUR\",\"nba:201604\":\"USA\",\"nba:201616\":\"USA\",\"nba:201619\":\"RUS\",\"nba:201628\":\"USA\",\"nba:201632\":\"IRN\",\"nba:201814\":\"USA\",\"nba:201933\":\"USA\",\"nba:201935\":\"USA\",\"nba:201939\":\"USA\",\"nba:201942\":\"USA\",\"nba:201948\":\"USA\",\"nba:201949\":\"USA\",\"nba:201950\":\"USA\",\"nba:201954\":\"USA\",\"nba:201957\":\"USA\",\"nba:201959\":\"USA\",\"nba:201963\":\"COD\",\"nba:201965\":\"USA\",\"nba:201966\":\"USA\",\"nba:201967\":\"USA\",\"nba:201969\":\"USA\",\"nba:201972\":\"USA\",\"nba:201975\":\"USA\",\"nba:201980\":\"USA\",\"nba:201985\":\"USA\",\"nba:201988\":\"AUS\",\"nba:201991\":\"USA\",\"nba:202\":\"USA\",\"nba:202066\":\"USA\",\"nba:202322\":\"USA\",\"nba:202323\":\"USA\",\"nba:202326\":\"USA\",\"nba:202330\":\"USA\",\"nba:202331\":\"USA\",\"nba:202332\":\"USA\",\"nba:202333\":\"USA\",\"nba:202334\":\"USA\",\"nba:202336\":\"USA\",\"nba:202342\":\"USA\",\"nba:202346\":\"USA\",\"nba:202347\":\"USA\",\"nba:202351\":\"USA\",\"nba:202355\":\"USA\",\"nba:202356\":\"USA\",\"nba:202360\":\"USA\",\"nba:202361\":\"USA\",\"nba:202366\":\"JAM\",\"nba:202371\":\"USA\",\"nba:202377\":\"FRA\",\"nba:202378\":\"USA\",\"nba:202380\":\"SEN\",\"nba:202382\":\"USA\",\"nba:202386\":\"USA\",\"nba:202388\":\"USA\",\"nba:202389\":\"RUS\",\"nba:202391\":\"USA\",\"nba:202395\":\"USA\",\"nba:202396\":\"JAM\",\"nba:202399\":\"USA\",\"nba:202681\":\"USA\",\"nba:202684\":\"USA\",\"nba:202685\":\"LTU\",\"nba:202687\":\"COD\",\"nba:202689\":\"USA\",\"nba:202691\":\"USA\",\"nba:202695\":\"USA\",\"nba:202696\":\"MNE\",\"nba:202697\":\"USA\",\"nba:202699\":\"USA\",\"nba:202704\":\"USA\",\"nba:202709\":\"CAN\",\"nba:202710\":\"USA\",\"nba:202720\":\"USA\",\"nba:202726\":\"USA\",\"nba:202730\":\"USA\",\"nba:202918\":\"USA\",\"nba:203\":\"USA\",\"nba:2030\":\"USA\",\"nba:203076\":\"USA\",\"nba:203078\":\"USA\",\"nba:203081\":\"USA\",\"nba:203083\":\"USA\",\"nba:203084\":\"USA\",\"nba:203100\":\"USA\",\"nba:203105\":\"NGA\",\"nba:203110\":\"USA\",\"nba:203114\":\"USA\",\"nba:203142\":\"USA\",\"nba:203186\":\"USA\",\"nba:2033\":\"USA\",\"nba:203382\":\"AUS\",\"nba:2034\":\"USA\",\"nba:203468\":\"USA\",\"nba:203471\":\"DEU\",\"nba:203482\":\"CAN\",\"nba:203484\":\"USA\",\"nba:203486\":\"USA\",\"nba:203490\":\"USA\",\"nba:203493\":\"USA\",\"nba:203497\":\"FRA\",\"nba:2035\":\"USA\",\"nba:203500\":\"NZL\",\"nba:203501\":\"USA\",\"nba:203507\":\"GRC\",\"nba:203521\":\"AUS\",\"nba:203524\":\"USA\",\"nba:203552\":\"USA\",\"nba:2036\":\"USA\",\"nba:203648\":\"GRC\",\"nba:2037\":\"USA\",\"nba:2038\":\"USA\",\"nba:203895\":\"USA\",\"nba:203897\":\"USA\",\"nba:2039\":\"USA\",\"nba:203901\":\"USA\",\"nba:203903\":\"USA\",\"nba:203914\":\"USA\",\"nba:203924\":\"USA\",\"nba:203926\":\"USA\",\"nba:203932\":\"USA\",\"nba:203935\":\"USA\",\"nba:203937\":\"CHN\",\"nba:203939\":\"CAN\",\"nba:203944\":\"USA\",\"nba:203949\":\"USA\",\"nba:203952\":\"CAN\",\"nba:203954\":\"USA\",\"nba:203957\":\"AUS\",\"nba:203961\":\"USA\",\"nba:203967\":\"HRV\",\"nba:203991\":\"CHE\",\"nba:203992\":\"SRB\",\"nba:203994\":\"BIH\",\"nba:203995\":\"SRB\",\"nba:203999\":\"SRB\",\"nba:204\":\"USA\",\"nba:2040\":\"FRA\",\"nba:204001\":\"LVA\",\"nba:204060\":\"AUS\",\"nba:2041\":\"USA\",\"nba:2042\":\"USA\",\"nba:2043\":\"USA\",\"nba:204456\":\"USA\",\"nba:2045\":\"TUR\",\"nba:2047\":\"USA\",\"nba:2049\":\"USA\",\"nba:2050\":\"USA\",\"nba:2051\":\"USA\",\"nba:2052\":\"USA\",\"nba:2053\":\"HRV\",\"nba:2054\":\"GRC\",\"nba:2055\":\"SEN\",\"nba:2056\":\"SVN\",\"nba:2058\":\"USA\",\"nba:2059\":\"MEX\",\"nba:2063\":\"USA\",\"nba:2067\":\"USA\",\"nba:2068\":\"USA\",\"nba:2071\":\"NGA\",\"nba:2072\":\"USA\",\"nba:2073\":\"USA\",\"nba:208\":\"USA\",\"nba:209\":\"USA\",\"nba:2098\":\"UKR\",\"nba:21\":\"USA\",\"nba:210\":\"USA\",\"nba:2106\":\"ARG\",\"nba:2124\":\"USA\",\"nba:213\":\"USA\",\"nba:2130\":\"USA\",\"nba:2137\":\"USA\",\"nba:2143\":\"ARG\",\"nba:216\":\"USA\",\"nba:219\":\"USA\",\"nba:2198\":\"USA\",\"nba:2199\":\"USA\",\"nba:22\":\"NLD\",\"nba:2200\":\"ESP\",\"nba:2201\":\"USA\",\"nba:2202\":\"USA\",\"nba:2203\":\"USA\",\"nba:2205\":\"SEN\",\"nba:2206\":\"USA\",\"nba:2207\":\"USA\",\"nba:2209\":\"USA\",\"nba:221\":\"USA\",\"nba:2210\":\"USA\",\"nba:2211\":\"USA\",\"nba:2212\":\"USA\",\"nba:2214\":\"USA\",\"nba:2215\":\"USA\",\"nba:2216\":\"USA\",\"nba:2217\":\"USA\",\"nba:2218\":\"USA\",\"nba:2219\":\"USA\",\"nba:2220\":\"USA\",\"nba:2222\":\"USA\",\"nba:2225\":\"USA\",\"nba:2229\":\"USA\",\"nba:2230\":\"USA\",\"nba:2239\":\"USA\",\"nba:224\":\"USA\",\"nba:2240\":\"USA\",\"nba:2242\":\"USA\",\"nba:2243\":\"USA\",\"nba:2244\":\"USA\",\"nba:2246\":\"TUR\",\"nba:2250\":\"USA\",\"nba:2254\":\"USA\",\"nba:2257\":\"CMR\",\"nba:2260\":\"USA\",\"nba:2261\":\"USA\",\"nba:228\":\"USA\",\"nba:229\":\"USA\",\"nba:2294\":\"USA\",\"nba:23\":\"USA\",\"nba:2352\":\"USA\",\"nba:2365\":\"USA\",\"nba:2366\":\"USA\",\"nba:2370\":\"CHN\",\"nba:238\":\"USA\",\"nba:239\":\"USA\",\"nba:2397\":\"CHN\",\"nba:2400\":\"USA\",\"nba:2403\":\"BRA\",\"nba:2404\":\"USA\",\"nba:2405\":\"USA\",\"nba:2406\":\"USA\",\"nba:2407\":\"USA\",\"nba:2408\":\"USA\",\"nba:2410\":\"USA\",\"nba:2411\":\"SVN\",\"nba:2412\":\"CZE\",\"nba:2415\":\"USA\",\"nba:2416\":\"USA\",\"nba:2417\":\"USA\",\"nba:2418\":\"USA\",\"nba:2419\":\"USA\",\"nba:2423\":\"USA\",\"nba:2424\":\"USA\",\"nba:2427\":\"USA\",\"nba:2428\":\"USA\",\"nba:2429\":\"NLD\",\"nba:243\":\"USA\",\"nba:2430\":\"USA\",\"nba:2431\":\"AUS\",\"nba:2436\":\"USA\",\"nba:244\":\"USA\",\"nba:2440\":\"USA\",\"nba:2441\":\"USA\",\"nba:2442\":\"USA\",\"nba:2443\":\"LTU\",\"nba:2446\":\"USA\",\"nba:2447\":\"USA\",\"nba:2449\":\"ARG\",\"nba:2452\":\"USA\",\"nba:2453\":\"SRB\",\"nba:2457\":\"USA\",\"nba:246\":\"USA\",\"nba:2469\":\"USA\",\"nba:247\":\"USA\",\"nba:2471\":\"USA\",\"nba:248\":\"USA\",\"nba:2484\":\"USA\",\"nba:2492\":\"USA\",\"nba:2501\":\"USA\",\"nba:251\":\"USA\",\"nba:252\":\"USA\",\"nba:2541\":\"FRA\",\"nba:2544\":\"USA\",\"nba:2545\":\"SRB\",\"nba:2546\":\"USA\",\"nba:2547\":\"USA\",\"nba:2548\":\"USA\",\"nba:2549\":\"USA\",\"nba:255\":\"USA\",\"nba:2553\":\"USA\",\"nba:2554\":\"FRA\",\"nba:2555\":\"USA\",\"nba:2556\":\"USA\",\"nba:2560\":\"SRB\",\"nba:2561\":\"USA\",\"nba:2562\":\"MNE\",\"nba:2563\":\"USA\",\"nba:2564\":\"FRA\",\"nba:2567\":\"USA\",\"nba:2568\":\"ARG\",\"nba:2569\":\"NGA\",\"nba:2570\":\"USA\",\"nba:2571\":\"BRA\",\"nba:2572\":\"USA\",\"nba:2573\":\"POL\",\"nba:2574\":\"USA\",\"nba:2575\":\"USA\",\"nba:258\":\"USA\",\"nba:2585\":\"GEO\",\"nba:2586\":\"USA\",\"nba:2588\":\"USA\",\"nba:2590\":\"USA\",\"nba:2592\":\"USA\",\"nba:2594\":\"USA\",\"nba:26\":\"AUS\",\"nba:2617\":\"USA\",\"nba:2624\":\"USA\",\"nba:265\":\"USA\",\"nba:2669\":\"USA\",\"nba:2679\":\"USA\",\"nba:2694\":\"USA\",\"nba:270\":\"USA\",\"nba:271\":\"USA\",\"nba:2730\":\"USA\",\"nba:2733\":\"USA\",\"nba:2736\":\"GBR\",\"nba:2738\":\"USA\",\"nba:2744\":\"USA\",\"nba:2746\":\"USA\",\"nba:2747\":\"USA\",\"nba:2748\":\"USA\",\"nba:2749\":\"USA\",\"nba:275\":\"USA\",\"nba:2750\":\"RUS\",\"nba:2754\":\"USA\",\"nba:2755\":\"USA\",\"nba:2757\":\"SVN\",\"nba:2760\":\"BRA\",\"nba:2766\":\"USA\",\"nba:2767\":\"USA\",\"nba:278\":\"USA\",\"nba:2788\":\"BEL\",\"nba:279\":\"USA\",\"nba:28\":\"USA\",\"nba:281\":\"USA\",\"nba:283\":\"USA\",\"nba:2853\":\"USA\",\"nba:287\":\"USA\",\"nba:288\":\"USA\",\"nba:289\":\"USA\",\"nba:291\":\"USA\",\"nba:292\":\"USA\",\"nba:293\":\"USA\",\"nba:296\":\"CAN\",\"nba:297\":\"USA\",\"nba:299\":\"USA\",\"nba:30\":\"USA\",\"nba:302\":\"USA\",\"nba:304\":\"USA\",\"nba:305\":\"USA\",\"nba:317\":\"USA\",\"nba:323\":\"USA\",\"nba:324\":\"USA\",\"nba:328\":\"USA\",\"nba:330\":\"USA\",\"nba:333\":\"USA\",\"nba:335\":\"USA\",\"nba:339\":\"USA\",\"nba:341\":\"USA\",\"nba:342\":\"USA\",\"nba:345\":\"USA\",\"nba:35\":\"USA\",\"nba:351\":\"USA\",\"nba:353\":\"USA\",\"nba:355\":\"USA\",\"nba:356\":\"USA\",\"nba:358\":\"USA\",\"nba:359\":\"USA\",\"nba:36\":\"LTU\",\"nba:361\":\"USA\",\"nba:363\":\"USA\",\"nba:369\":\"USA\",\"nba:371\":\"USA\",\"nba:375\":\"USA\",\"nba:376\":\"USA\",\"nba:378\":\"USA\",\"nba:380\":\"USA\",\"nba:383\":\"USA\",\"nba:386\":\"USA\",\"nba:389\":\"USA\",\"nba:397\":\"USA\",\"nba:399\":\"USA\",\"nba:400\":\"USA\",\"nba:402\":\"USA\",\"nba:404\":\"USA\",\"nba:406\":\"USA\",\"nba:41\":\"USA\",\"nba:416\":\"USA\",\"nba:417\":\"USA\",\"nba:418\":\"USA\",\"nba:42\":\"USA\",\"nba:420\":\"USA\",\"nba:422\":\"USA\",\"nba:431\":\"USA\",\"nba:432\":\"USA\",\"nba:433\":\"USA\",\"nba:436\":\"USA\",\"nba:442\":\"USA\",\"nba:445\":\"USA\",\"nba:448\":\"USA\",\"nba:452\":\"USA\",\"nba:456\":\"USA\",\"nba:458\":\"USA\",\"nba:461\":\"USA\",\"nba:467\":\"USA\",\"nba:468\":\"USA\",\"nba:469\":\"USA\",\"nba:47\":\"USA\",\"nba:470\":\"USA\",\"nba:475\":\"USA\",\"nba:49\":\"ROU\",\"nba:51\":\"USA\",\"nba:52\":\"USA\",\"nba:53\":\"USA\",\"nba:54\":\"USA\",\"nba:55\":\"USA\",\"nba:56\":\"USA\",\"nba:57\":\"USA\",\"nba:600001\":\"USA\",\"nba:600003\":\"USA\",\"nba:600005\":\"USA\",\"nba:600006\":\"USA\",\"nba:600012\":\"USA\",\"nba:600013\":\"USA\",\"nba:600014\":\"USA\",\"nba:600015\":\"USA\",\"nba:61\":\"VEN\",\"nba:64\":\"USA\",\"nba:67\":\"USA\",\"nba:672\":\"USA\",\"nba:679\":\"USA\",\"nba:680\":\"USA\",\"nba:685\":\"USA\",\"nba:686\":\"USA\",\"nba:688\":\"USA\",\"nba:690\":\"USA\",\"nba:692\":\"USA\",\"nba:693\":\"USA\",\"nba:696\":\"USA\",\"nba:697\":\"USA\",\"nba:698\":\"USA\",\"nba:699\":\"USA\",\"nba:70\":\"USA\",\"nba:703\":\"USA\",\"nba:708\":\"USA\",\"nba:711\":\"USA\",\"nba:714\":\"USA\",\"nba:717\":\"LTU\",\"nba:718\":\"USA\",\"nba:72\":\"USA\",\"nba:722\":\"USA\",\"nba:726\":\"USA\",\"nba:727\":\"USA\",\"nba:73\":\"USA\",\"nba:731\":\"USA\",\"nba:735\":\"USA\",\"nba:738\":\"USA\",\"nba:739\":\"USA\",\"nba:753\":\"USA\",\"nba:754\":\"USA\",\"nba:757\":\"USA\",\"nba:76\":\"USA\",\"nba:760\":\"USA\",\"nba:76001\":\"USA\",\"nba:76003\":\"USA\",\"nba:76011\":\"USA\",\"nba:76016\":\"USA\",\"nba:76017\":\"USA\",\"nba:76027\":\"USA\",\"nba:76054\":\"USA\",\"nba:76056\":\"USA\",\"nba:76093\":\"USA\",\"nba:76097\":\"USA\",\"nba:761\":\"USA\",\"nba:76107\":\"USA\",\"nba:76127\":\"USA\",\"nba:76134\":\"USA\",\"nba:76138\":\"USA\",\"nba:76144\":\"USA\",\"nba:76152\":\"USA\",\"nba:76162\":\"USA\",\"nba:76166\":\"USA\",\"nba:76170\":\"USA\",\"nba:76176\":\"USA\",\"nba:762\":\"USA\",\"nba:76233\":\"USA\",\"nba:76247\":\"USA\",\"nba:76265\":\"USA\",\"nba:76272\":\"USA\",\"nba:76290\":\"USA\",\"nba:763\":\"USA\",\"nba:76317\":\"USA\",\"nba:76329\":\"USA\",\"nba:76348\":\"USA\",\"nba:76362\":\"USA\",\"nba:76365\":\"USA\",\"nba:76375\":\"USA\",\"nba:76385\":\"USA\",\"nba:76386\":\"USA\",\"nba:76392\":\"USA\",\"nba:764\":\"USA\",\"nba:76421\":\"USA\",\"nba:76441\":\"USA\",\"nba:76444\":\"USA\",\"nba:76453\":\"USA\",\"nba:76454\":\"USA\",\"nba:76462\":\"USA\",\"nba:76485\":\"USA\",\"nba:76487\":\"USA\",\"nba:76497\":\"USA\",\"nba:76499\":\"USA\",\"nba:765\":\"USA\",\"nba:76500\":\"USA\",\"nba:76502\":\"USA\",\"nba:76504\":\"USA\",\"nba:76516\":\"USA\",\"nba:76518\":\"USA\",\"nba:76526\":\"USA\",\"nba:76539\":\"USA\",\"nba:76545\":\"USA\",\"nba:76552\":\"USA\",\"nba:76583\":\"USA\",\"nba:76599\":\"USA\",\"nba:766\":\"USA\",\"nba:76616\":\"USA\",\"nba:76631\":\"USA\",\"nba:76668\":\"USA\",\"nba:76670\":\"USA\",\"nba:76673\":\"USA\",\"nba:76680\":\"USA\",\"nba:76681\":\"USA\",\"nba:76713\":\"USA\",\"nba:76715\":\"USA\",\"nba:76726\":\"USA\",\"nba:76750\":\"USA\",\"nba:76753\":\"USA\",\"nba:76804\":\"USA\",\"nba:76821\":\"USA\",\"nba:76826\":\"USA\",\"nba:76832\":\"USA\",\"nba:76876\":\"USA\",\"nba:76882\":\"USA\",\"nba:76887\":\"USA\",\"nba:76890\":\"USA\",\"nba:769\":\"USA\",\"nba:76902\":\"USA\",\"nba:76912\":\"USA\",\"nba:76970\":\"USA\",\"nba:76972\":\"USA\",\"nba:76979\":\"USA\",\"nba:76981\":\"USA\",\"nba:76983\":\"USA\",\"nba:76988\":\"USA\",\"nba:77012\":\"USA\",\"nba:77019\":\"USA\",\"nba:77034\":\"USA\",\"nba:77047\":\"USA\",\"nba:77054\":\"USA\",\"nba:77070\":\"USA\",\"nba:77074\":\"USA\",\"nba:77093\":\"USA\",\"nba:77097\":\"USA\",\"nba:77106\":\"USA\",\"nba:77129\":\"USA\",\"nba:77141\":\"USA\",\"nba:77142\":\"USA\",\"nba:77160\":\"USA\",\"nba:77167\":\"USA\",\"nba:77175\":\"USA\",\"nba:77193\":\"USA\",\"nba:77196\":\"USA\",\"nba:77246\":\"USA\",\"nba:77264\":\"USA\",\"nba:77326\":\"USA\",\"nba:77340\":\"USA\",\"nba:77376\":\"USA\",\"nba:77377\":\"USA\",\"nba:77380\":\"USA\",\"nba:77412\":\"USA\",\"nba:77418\":\"USA\",\"nba:77420\":\"USA\",\"nba:77438\":\"USA\",\"nba:77449\":\"USA\",\"nba:77459\":\"USA\",\"nba:77463\":\"USA\",\"nba:77484\":\"USA\",\"nba:77498\":\"USA\",\"nba:77532\":\"USA\",\"nba:77533\":\"USA\",\"nba:77554\":\"USA\",\"nba:77615\":\"USA\",\"nba:77618\":\"USA\",\"nba:77626\":\"USA\",\"nba:77633\":\"USA\",\"nba:77669\":\"USA\",\"nba:77685\":\"USA\",\"nba:77689\":\"USA\",\"nba:77721\":\"USA\",\"nba:77751\":\"USA\",\"nba:77819\":\"USA\",\"nba:77820\":\"USA\",\"nba:77844\":\"USA\",\"nba:77845\":\"HRV\",\"nba:77847\":\"USA\",\"nba:77879\":\"USA\",\"nba:779\":\"USA\",\"nba:77905\":\"USA\",\"nba:77929\":\"USA\",\"nba:77946\":\"USA\",\"nba:77973\":\"USA\",\"nba:77993\":\"USA\",\"nba:78014\":\"USA\",\"nba:78025\":\"USA\",\"nba:78041\":\"USA\",\"nba:78047\":\"USA\",\"nba:78049\":\"USA\",\"nba:78055\":\"USA\",\"nba:78076\":\"USA\",\"nba:78097\":\"USA\",\"nba:781\":\"USA\",\"nba:78110\":\"USA\",\"nba:78126\":\"USA\",\"nba:78139\":\"USA\",\"nba:78146\":\"USA\",\"nba:78149\":\"USA\",\"nba:78150\":\"USA\",\"nba:78157\":\"USA\",\"nba:78173\":\"USA\",\"nba:78190\":\"USA\",\"nba:782\":\"USA\",\"nba:78200\":\"USA\",\"nba:78202\":\"USA\",\"nba:783\":\"USA\",\"nba:78304\":\"USA\",\"nba:78310\":\"USA\",\"nba:78318\":\"USA\",\"nba:78326\":\"USA\",\"nba:78331\":\"BHS\",\"nba:78350\":\"USA\",\"nba:78369\":\"USA\",\"nba:78375\":\"USA\",\"nba:78381\":\"USA\",\"nba:78392\":\"USA\",\"nba:78398\":\"USA\",\"nba:78404\":\"USA\",\"nba:78406\":\"USA\",\"nba:78417\":\"USA\",\"nba:78435\":\"USA\",\"nba:78450\":\"USA\",\"nba:78482\":\"USA\",\"nba:78497\":\"USA\",\"nba:78500\":\"USA\",\"nba:78510\":\"USA\",\"nba:78520\":\"USA\",\"nba:78530\":\"USA\",\"nba:78532\":\"USA\",\"nba:78549\":\"USA\",\"nba:786\":\"USA\",\"nba:78600\":\"USA\",\"nba:787\":\"USA\",\"nba:788\":\"USA\",\"nba:81\":\"USA\",\"nba:82\":\"CAN\",\"nba:84\":\"USA\",\"nba:85\":\"USA\",\"nba:87\":\"USA\",\"nba:89\":\"USA\",\"nba:891\":\"USA\",\"nba:892\":\"USA\",\"nba:893\":\"USA\",\"nba:894\":\"USA\",\"nba:895\":\"USA\",\"nba:896\":\"USA\",\"nba:897\":\"USA\",\"nba:899\":\"USA\",\"nba:9\":\"USA\",\"nba:900\":\"USA\",\"nba:901\":\"USA\",\"nba:902\":\"USA\",\"nba:903\":\"NLD\",\"nba:904\":\"USA\",\"nba:906\":\"USA\",\"nba:911\":\"USA\",\"nba:912\":\"USA\",\"nba:913\":\"USA\",\"nba:915\":\"USA\",\"nba:916\":\"USA\",\"nba:920\":\"USA\",\"nba:921\":\"USA\",\"nba:922\":\"USA\",\"nba:923\":\"USA\",\"nba:924\":\"USA\",\"nba:925\":\"USA\",\"nba:926\":\"USA\",\"nba:927\":\"USA\",\"nba:93\":\"USA\",\"nba:930\":\"USA\",\"nba:932\":\"USA\",\"nba:934\":\"USA\",\"nba:935\":\"USA\",\"nba:937\":\"USA\",\"nba:938\":\"USA\",\"nba:940\":\"USA\",\"nba:941\":\"USA\",\"nba:947\":\"USA\",\"nba:948\":\"USA\",\"nba:949\":\"USA\",\"nba:95\":\"USA\",\"nba:950\":\"USA\",\"nba:951\":\"USA\",\"nba:952\":\"USA\",\"nba:953\":\"USA\",\"nba:954\":\"USA\",\"nba:955\":\"USA\",\"nba:958\":\"UKR\",\"nba:959\":\"CAN\",\"nba:96\":\"USA\",\"nba:962\":\"USA\",\"nba:965\":\"USA\",\"nba:966\":\"USA\",\"nba:968\":\"USA\",\"nba:969\":\"USA\",\"nba:97\":\"USA\",\"nba:977\":\"USA\",\"nba:978\":\"SRB\",\"nba:979\":\"USA\",\"nba:98\":\"USA\",\"nba:980\":\"USA\",\"nba:981\":\"GRC\",\"nba:983\":\"USA\",\"nba:990\":\"USA\",\"nba:994\":\"USA\"},\"aliases\":{\"nba:1641831\":\"draft2026:malique-lewis\",\"nba:1643563\":\"draft2026:richie-saunders\",\"nba:1643583\":\"draft2026:jack-kayil\",\"nba:1643585\":\"draft2026:vsevolod-ishchenko\",\"nba:1643589\":\"draft2026:tyler-nickel\",\"nba:1643626\":\"draft2026:trey-kaufman-renn\",\"nba:1643650\":\"draft2026:lajae-jones\",\"nba:1643712\":\"draft2026:narcisse-ngoy\"}}");
	globalThis.__NBA_ROSTER_DATA__ = d;
})();
globalThis.__NBA_STARTUP_DATA_BUILDS__=globalThis.__NBA_STARTUP_DATA_BUILDS__||{};globalThis.__NBA_STARTUP_DATA_BUILDS__.roster="source-bca09cae6cfe9c40";