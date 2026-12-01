export const RECIPES=[
{name:'spear',station:'field',ingredients:{pole:2,driftwood:1},output:{item:'spear',count:1}},
{name:'torch',station:'field',ingredients:{pole:1,leaf:2},output:{item:'torch',count:1}},
{name:'drying rack',station:'field',ingredients:{pole:3,rope:1},output:{item:'rackkit',count:1}},
{name:'fish trap',station:'field',ingredients:{pole:2,rope:1},output:{item:'trap',count:1}},
{name:'bandage',station:'field',ingredients:{leaf:2},output:{item:'bandage',count:1}},
{name:'cooked crab',station:'fire',ingredients:{crab:1},output:{item:'cooked',count:1}},
{name:'rope',station:'field',ingredients:{leaf:3},output:{item:'rope',count:1}},
{name:'flare',station:'field',ingredients:{leaf:2,clay:1},output:{item:'flare',count:1}},
{name:'paddle',station:'field',ingredients:{pole:2,driftwood:1},output:{item:'paddle',count:1}},
{name:'pyre bundle',station:'field',ingredients:{pole:2,leaf:2},output:{item:'pyre',count:1}},
];
export function craft(p,index){const recipe=RECIPES[index];if(!recipe)return false;for(const [key,count] of Object.entries(recipe.ingredients))if((p.inv[key]||0)<count)return false;for(const [key,count] of Object.entries(recipe.ingredients))p.inv[key]-=count;p.inv[recipe.output.item]=(p.inv[recipe.output.item]||0)+recipe.output.count;return recipe.name}
