import { categories, type Category } from "$lib/types";

export function match(param: string): param is Category { // if this returns true, the result is of type Category
    if (categories.includes(param) || param === 'pricing' || param === 'about') {
        return true
    } else {
        return false
    }
} 