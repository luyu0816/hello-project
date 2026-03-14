#!/usr/bin/env node
// -*- coding: utf-8 -*-

/**
 * Hello World 示例程序 - JavaScript版本
 */

/**
 * 输出 Hello World 消息
 */
function helloWorld() {
    console.log("Hello, World!");
    console.log("欢迎使用Hello项目！");
}

/**
 * 向指定的人问好
 * @param {string} name - 人的名字
 */
function helloName(name) {
    if (name) {
        console.log(`Hello, ${name}! 欢迎来到Hello项目！`);
    } else {
        helloWorld();
    }
}

/**
 * 主函数
 */
function main() {
    console.log("=".repeat(50));
    console.log("Hello World - JavaScript版本");
    console.log("=".repeat(50));
    
    // 基本的Hello World
    helloWorld();
    
    console.log("\n" + "-".repeat(30));
    
    // 带名字的问候
    const names = ["Alice", "Bob", "Charlie"];
    names.forEach(name => {
        helloName(name);
    });
    
    console.log("\n" + "=".repeat(50));
    console.log("程序执行完成！");
}

// 运行主函数
main();