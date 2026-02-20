# Mock API 接口文档

本目录下包含了项目所有的模拟API接口定义，用于前端开发和测试。

## 目录结构

```
mock/
├── acl/
│   ├── menu.ts              # 菜单管理接口
│   ├── permission.ts        # 权限管理接口
│   ├── roleList.ts          # 角色管理接口
│   └── userList.ts          # 用户管理接口
├── product/
│   ├── attr.ts              # 商品属性接口
│   ├── category.ts          # 商品分类接口
│   ├── sku.ts               # 商品SKU接口
│   ├── spu.ts               # 商品SPU接口
│   └── tradmark.ts          # 商品品牌接口
├── fileUpload.ts            # 文件上传接口
├── user.ts                  # 用户认证接口
└── README.md                # 接口文档
```

## 接口列表

### 1. 用户认证接口 (user.ts)

#### 1.1 用户登录

- **路径**: `/api/user/login`
- **方法**: `POST`
- **功能**: 用户登录验证
- **请求参数**:
  ```json
  {
    "username": "admin",
    "password": "111111"
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "token": "string",
      "username": "admin"
    },
    "message": "success"
  }
  ```

#### 1.2 获取用户信息

- **路径**: `/api/user/info`
- **方法**: `GET`
- **功能**: 获取当前登录用户信息
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 1,
      "username": "admin",
      "avatar": "string",
      "roles": ["admin"],
      "name": "管理员"
    },
    "message": "success"
  }
  ```

#### 1.3 用户退出登录

- **路径**: `/api/user/logout`
- **方法**: `POST`
- **功能**: 用户退出登录
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": null,
    "message": "success"
  }
  ```

### 2. 用户管理接口 (acl/userList.ts)

#### 2.1 获取用户列表

- **路径**: `/api/acl/user/list`
- **方法**: `GET`
- **功能**: 分页获取用户列表
- **请求参数**:
  - `currentPage`: 当前页码 (默认: 1)
  - `pageSize`: 每页条数 (默认: 5)
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "records": [
        {
          "id": 1,
          "username": "string",
          "email": "string",
          "phone": "string",
          "status": 1,
          "createTime": "string"
        }
      ],
      "total": 20,
      "currentPage": 1,
      "pageSize": 5
    },
    "message": "success"
  }
  ```

#### 2.2 添加用户

- **路径**: `/api/acl/user/add`
- **方法**: `POST`
- **功能**: 添加新用户
- **请求参数**:
  ```json
  {
    "username": "string",
    "password": "string",
    "email": "string",
    "phone": "string"
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 21,
      "username": "string",
      "email": "string",
      "phone": "string",
      "status": 1,
      "createTime": "string"
    },
    "message": "添加成功"
  }
  ```

#### 2.3 获取用户详情

- **路径**: `/api/acl/user/data{id}`
- **方法**: `GET`
- **功能**: 获取指定用户的详细信息
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 1,
      "username": "string",
      "email": "string",
      "phone": "string",
      "status": 1,
      "createTime": "string"
    },
    "message": "success"
  }
  ```

### 3. 菜单管理接口 (acl/menu.ts)

#### 3.1 获取全部菜单数据

- **路径**: `/api/acl/menu/list`
- **方法**: `GET`
- **功能**: 获取所有菜单列表，包含父子关系
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "name": "权限管理",
        "type": 2,
        "level": 1,
        "children": [
          {
            "id": 2,
            "name": "角色管理",
            "type": 2,
            "level": 2,
            "children": []
          }
        ]
      }
    ],
    "message": "success"
  }
  ```

#### 3.2 添加菜单

- **路径**: `/api/acl/menu/add`
- **方法**: `POST`
- **功能**: 添加新菜单
- **请求参数**:
  ```json
  {
    "name": "新菜单",
    "parentId": 1,
    "type": 2,
    "level": 2
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 100,
      "name": "新菜单",
      "parentId": 1,
      "type": 2,
      "level": 2
    },
    "message": "添加成功"
  }
  ```

#### 3.3 更新菜单

- **路径**: `/api/acl/menu/update`
- **方法**: `PUT`
- **功能**: 更新菜单信息
- **请求参数**:
  ```json
  {
    "id": 1,
    "name": "更新后的菜单名",
    "type": 2,
    "level": 1
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 1,
      "name": "更新后的菜单名",
      "type": 2,
      "level": 1
    },
    "message": "更新成功"
  }
  ```

#### 3.4 删除菜单

- **路径**: `/api/acl/menu/delete/:id`
- **方法**: `DELETE`
- **功能**: 删除指定菜单
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": null,
    "message": "删除成功"
  }
  ```

### 4. 角色管理接口 (acl/roleList.ts)

#### 4.1 获取角色列表

- **路径**: `/api/acl/role/list`
- **方法**: `GET`
- **功能**: 获取所有角色列表
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "roleName": "超级管理员",
        "createTime": "2023-01-01 00:00:00",
        "updateTime": "2023-01-01 00:00:00"
      }
    ],
    "message": "success"
  }
  ```

#### 4.2 添加角色

- **路径**: `/api/acl/role/add`
- **方法**: `POST`
- **功能**: 添加新角色
- **请求参数**:
  ```json
  {
    "roleName": "新角色"
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 100,
      "roleName": "新角色",
      "createTime": "2023-01-01 00:00:00",
      "updateTime": "2023-01-01 00:00:00"
    },
    "message": "success"
  }
  ```

#### 4.3 分页获取角色列表

- **路径**: `/api/acl/role/listByPage`
- **方法**: `GET`
- **功能**: 分页获取角色列表
- **请求参数**:
  - `pageNum`: 当前页码 (默认: 1)
  - `pageSize`: 每页条数 (默认: 5)
  - `roleName`: 角色名称搜索关键词
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "records": [
        {
          "id": 1,
          "roleName": "超级管理员",
          "createTime": "2023-01-01 00:00:00",
          "updateTime": "2023-01-01 00:00:00"
        }
      ],
      "total": 10,
      "pageNum": 1,
      "pageSize": 5
    },
    "message": "success"
  }
  ```

#### 4.4 更新角色

- **路径**: `/api/acl/role/update`
- **方法**: `PUT`
- **功能**: 更新角色信息
- **请求参数**:
  ```json
  {
    "id": 1,
    "roleName": "更新后的角色名"
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": 1,
      "roleName": "更新后的角色名",
      "createTime": "2023-01-01 00:00:00",
      "updateTime": "2023-01-01 00:00:00"
    },
    "message": "success"
  }
  ```

#### 4.5 删除角色

- **路径**: `/api/acl/role/delete/:id`
- **方法**: `DELETE`
- **功能**: 删除指定角色
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": null,
    "message": "success"
  }
  ```

### 5. 权限管理接口 (acl/permission.ts)

#### 5.1 获取角色权限列表

- **路径**: `/api/acl/permission/list/:roleId`
- **方法**: `GET`
- **功能**: 获取指定角色的权限列表
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "name": "权限管理",
        "select": true,
        "children": [
          {
            "id": 2,
            "name": "角色管理",
            "select": true,
            "children": []
          }
        ]
      }
    ],
    "message": "success"
  }
  ```

#### 5.2 设置角色权限

- **路径**: `/api/acl/permission/set`
- **方法**: `POST`
- **功能**: 为角色分配权限
- **请求参数**:
  ```json
  {
    "roleId": 1,
    "permissionIds": [1, 2, 3]
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "name": "权限管理",
        "select": true,
        "children": []
      }
    ],
    "message": "角色1的权限已成功设置"
  }
  ```

### 6. 商品品牌接口 (product/tradmark.ts)

#### 6.1 获取品牌列表

- **路径**: `/api/product/baseTrademark/getTrademarkList`
- **方法**: `GET`
- **功能**: 获取所有品牌列表
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "name": "品牌名称",
        "logoUrl": "图片URL"
      }
    ],
    "message": "success"
  }
  ```

#### 6.2 分页获取品牌列表

- **路径**: `/api/product/baseTrademark/getTrademarkList/{page}/{limit}`
- **方法**: `GET`
- **功能**: 分页获取品牌列表
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "records": [
        {
          "id": 1,
          "name": "品牌名称",
          "logoUrl": "图片URL"
        }
      ],
      "total": 50,
      "page": 1,
      "limit": 10
    },
    "message": "success"
  }
  ```

### 7. 商品分类接口 (product/category.ts)

#### 7.1 获取一级分类列表

- **路径**: `/api/product/attr/category1`
- **方法**: `GET`
- **功能**: 获取所有一级分类
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "name": "一级分类名称"
      }
    ],
    "message": "success"
  }
  ```

#### 7.2 获取二级分类列表

- **路径**: `/api/product/attr/category2{id}`
- **方法**: `GET`
- **功能**: 根据一级分类ID获取二级分类
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 10,
        "name": "二级分类名称",
        "category1Id": 1
      }
    ],
    "message": "success"
  }
  ```

#### 7.3 获取三级分类列表

- **路径**: `/api/product/attr/category3{id}`
- **方法**: `GET`
- **功能**: 根据二级分类ID获取三级分类
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 100,
        "name": "三级分类名称",
        "category2Id": 10
      }
    ],
    "message": "success"
  }
  ```

### 8. 商品SPU接口 (product/spu.ts)

#### 8.1 获取SPU列表

- **路径**: `/api/product/spu/list`
- **方法**: `GET`
- **功能**: 分页获取SPU列表
- **请求参数**:
  - `category3Id`: 三级分类ID
  - `pageNum`: 当前页码
  - `pageSize`: 每页条数
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "records": [
        {
          "id": 1,
          "spuName": "SPU名称",
          "description": "SPU描述",
          "category3Id": 100,
          "tmId": 1,
          "spuImageList": [],
          "spuPosterList": []
        }
      ],
      "total": 100,
      "pageNum": 1,
      "pageSize": 10
    },
    "message": "success"
  }
  ```

### 9. 商品SKU接口 (product/sku.ts)

#### 9.1 获取SKU列表

- **路径**: `/api/product/sku/list{spuId}`
- **方法**: `GET`
- **功能**: 根据SPU ID获取SKU列表
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1,
        "skuName": "SKU名称",
        "price": 1000,
        "spuId": 1,
        "category3Id": 100,
        "tmId": 1,
        "skuImageList": [],
        "skuSaleAttrValueList": []
      }
    ],
    "message": "success"
  }
  ```

### 10. 商品属性接口 (product/attr.ts)

#### 10.1 获取属性值列表

- **路径**: `/api/product/attr/value-list`
- **方法**: `GET`
- **功能**: 根据分类ID获取属性值列表
- **请求参数**:
  - `category1Id`: 一级分类ID
  - `category2Id`: 二级分类ID
  - `category3Id`: 三级分类ID
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 1001,
        "attrName": "品牌",
        "categoryId": 10101,
        "categoryLevel": 3,
        "attrValueList": [
          {
            "id": 100101,
            "valueName": "苹果",
            "attrId": 1001,
            "category3Id": 10101
          }
        ]
      }
    ],
    "message": "获取属性值列表成功"
  }
  ```

#### 10.2 添加/更新属性

- **路径**: `/api/product/attr/add-update`
- **方法**: `POST`
- **功能**: 添加或更新商品属性
- **请求参数**:
  ```json
  {
    "attrName": "新属性",
    "attrValueList": [{ "valueName": "值1" }, { "valueName": "值2" }],
    "categoryId": 10101
  }
  ```
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": [
      {
        "id": 100101,
        "valueName": "值1",
        "attrId": 1001,
        "category3Id": 10101
      }
    ],
    "message": "新增三级分类ID为10101的属性成功"
  }
  ```

#### 10.3 删除属性

- **路径**: `/api/product/attr/delete{id}`
- **方法**: `DELETE`
- **功能**: 删除指定属性
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": null,
    "message": "删除属性ID为1001的属性成功"
  }
  ```

#### 10.4 删除属性值

- **路径**: `/api/product/attr/value/delete{id}`
- **方法**: `DELETE`
- **功能**: 删除指定属性值
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": undefined,
    "message": "删除属性'品牌'下的属性值'苹果'成功"
  }
  ```

### 11. 文件上传接口 (fileUpload.ts)

#### 11.1 上传图片

- **路径**: `/api/file/upload/image`
- **方法**: `POST`
- **功能**: 上传图片文件
- **请求参数**: 表单数据 (key: file)
- **响应格式**:
  ```json
  {
    "code": 200,
    "data": {
      "id": "1",
      "imageUrl": "https://picsum.photos/seed/1/200/200"
    },
    "message": "success"
  }
  ```

## 使用说明

1. 所有接口均以 `/api` 开头
2. 接口返回统一格式: `{ code: number, data: any, message: string }`
3. 分页接口返回格式: `{ records: [], total: number, pageNum: number, pageSize: number }`
4. 错误处理: code不为200时表示请求失败，message字段包含错误信息

## 开发说明

- 新增接口时请按照现有格式添加到对应的文件中
- 确保接口路径、方法、参数和响应格式与实际API保持一致
- 模拟数据应尽可能接近真实数据结构
- 为接口添加适当的注释说明
