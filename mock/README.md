# Mock API 接口文档

本目录下包含了项目所有的模拟API接口定义，用于前端开发和测试。

## 目录结构

```
mock/
├── acl/
│   └── userList.ts           # 用户管理接口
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

### 3. 商品品牌接口 (product/tradmark.ts)

#### 3.1 获取品牌列表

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

#### 3.2 分页获取品牌列表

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

### 4. 商品分类接口 (product/category.ts)

#### 4.1 获取一级分类列表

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

#### 4.2 获取二级分类列表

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

#### 4.3 获取三级分类列表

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

### 5. 商品SPU接口 (product/spu.ts)

#### 5.1 获取SPU列表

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

### 6. 商品SKU接口 (product/sku.ts)

#### 6.1 获取SKU列表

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

### 7. 文件上传接口 (fileUpload.ts)

#### 7.1 上传图片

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
