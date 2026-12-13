#include <iostream>
using namespace std;
// build 1 node
struct Node{
    int Data;
    Node *pNext;
};
// build cấu trúc danh sách lk đơn
struct singleList{
    Node *pHead;
};
// khởi tạo 1 danh sách
void initialize(singleList &L){
    L.pHead = NULL;
}
// xây dựng hàm tạo node
Node *createNode(int d){
    Node *p = new Node;
    p->Data = d;
    p->pNext = NULL;
    return p;    
}
// thêmnode vào đầu danh sách
void insertFirst(singleList &L, int d){
    Node *p = createNode(d);
    if (L.pHead == NULL){
        L.pHead = p;
    }
    else{
        p->pNext = L.pHead;
        L.pHead = p;
    }
}
// in toàn bộ danh sách
void printList(singleList L){
    Node *p = L.pHead;
    if (L.pHead == NULL){
        cout << "Danh sach rong!";
    }
    else{
        while (p != NULL){
            cout << p->Data << "\t";
            p = p->pNext;
        }
    }
}
//  in các số chia hết cho 3
void printChia3(singleList L){
    Node *p = L.pHead;
    cout << "\nCac so chia het cho 3: ";
    while (p!= NULL){
        if (p->Data % 3 == 0){
            cout << p->Data << "\t";
        }
        p = p->pNext;
    }
}

int main(){
    singleList L;
    initialize(L);
    insertFirst(L,2);
    insertFirst(L,3);
    insertFirst(L,4);
    insertFirst(L,5);
    insertFirst(L,6);
    insertFirst(L,7);
    printList(L);
    printChia3(L);
    return 0;
}