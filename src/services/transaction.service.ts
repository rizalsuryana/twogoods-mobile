import { BackendTransactionHistoryResponse, BackendTransactionResponse, CreateTransactionRequest, TransactionHistoryParams, TransactionHistoryResponse, TransactionResponse } from "../types/products";
import { api } from "./api";

// Transform backend response to UI-friendly format
function transformTransaction(backendTransaction: BackendTransactionResponse): TransactionResponse {
    const items = backendTransaction.transactionDetail.map(detail => ({
        productId: detail.product.id,
        productName: detail.product.productName,
        quantity: detail.quantity,
        price: detail.priceSell
    }));

    const totalAmount = backendTransaction.transactionDetail.reduce(
        (sum, detail) => sum + (detail.priceSell * detail.quantity),
        0
    );

    return {
        id: backendTransaction.id,
        customerId: backendTransaction.customer.id,
        transactionDate: backendTransaction.transactionDate,
        items,
        totalAmount
    };
}

export async function createTransaction(data: CreateTransactionRequest): Promise<TransactionResponse> {
    const res = await api.post("/transactions", data);
    const backendData: BackendTransactionResponse = res.data;
    return transformTransaction(backendData);
}

export async function getTransactionHistory(params: TransactionHistoryParams = {}): Promise<TransactionHistoryResponse> {
    const {
        page = 1,
        pageSize = 10,
        sortBy = "transactionDate",
        sortDir = "desc"
    } = params;

    const res = await api.get("/transactions/me", {
        params: { page, pageSize, sortBy, sortDir }
    });

    const backendData: BackendTransactionHistoryResponse = res.data;

    // Transform each transaction
    const transformedData: TransactionHistoryResponse = {
        data: backendData.data.map(transformTransaction),
        page: backendData.page,
        pageSize: backendData.pageSize,
        totalItems: backendData.totalItems,
        totalPages: backendData.totalPages
    };

    return transformedData;
}

export async function getTransactionById(id: string): Promise<TransactionResponse> {
    const res = await api.get(`/transactions/${id}`);
    const backendData: BackendTransactionResponse = res.data;
    return transformTransaction(backendData);
}
