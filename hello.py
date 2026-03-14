#!/usr/bin/env python3
# -*- coding: utf-8 -*-

"""
Hello World 示例程序 - Python版本
"""

def hello_world():
    """输出 Hello World 消息"""
    print("Hello, World!")
    print("欢迎使用Hello项目！")

def hello_name(name):
    """向指定的人问好"""
    if name:
        print(f"Hello, {name}! 欢迎来到Hello项目！")
    else:
        hello_world()

def main():
    """主函数"""
    print("=" * 50)
    print("Hello World - Python版本")
    print("=" * 50)
    
    # 基本的Hello World
    hello_world()
    
    print("\n" + "-" * 30)
    
    # 带名字的问候
    names = ["Alice", "Bob", "Charlie"]
    for name in names:
        hello_name(name)
    
    print("\n" + "=" * 50)
    print("程序执行完成！")

if __name__ == "__main__":
    main()